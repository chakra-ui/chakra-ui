import type { Transport } from "@modelcontextprotocol/sdk/shared/transport.js"
import type {
  JSONRPCMessage,
  JSONRPCRequest,
} from "@modelcontextprotocol/sdk/types.js"

type ResultResponse = {
  jsonrpc: "2.0"
  id: string | number
  result: Record<string, unknown>
}

const PROTOCOL_VERSION_META_KEY =
  "io.modelcontextprotocol/protocolVersion"
const MODERN_VERSION = "2026-07-28"

/** Methods whose 2026-07-28 results carry ttlMs + cacheScope. */
const CACHEABLE_METHODS = new Set([
  "tools/list",
  "prompts/list",
  "resources/list",
  "resources/templates/list",
  "resources/read",
])

/** Bounded tracking: a pooled process must not grow this without limit. */
const MAX_TRACKED_IDS = 4096

type TrackedRequest = { method: string; modern: boolean }

/**
 * Transport wrapper adding MCP protocol revision 2026-07-28
 * `server/discover` support on top of the SDK's legacy stdio transport.
 *
 * Modern clients (e.g. OpenCode) probe `server/discover` and only share
 * (pool) one connection across directories when the server offers the
 * 2026-07-28 revision. Without this wrapper the SDK answers the probe
 * with MethodNotFound, clients fall back to the legacy `initialize`
 * handshake, and every directory spawns its own server process.
 *
 * Behavior:
 * - `server/discover` requests are answered directly with
 *   `supportedVersions: ["2026-07-28"]` (capabilities mirror server.ts).
 * - Era is decided per request: the `_meta` protocol version on the
 *   request wins; a legacy `initialize` clears the connection latch so
 *   probe-then-fallback connections stay byte-identical legacy traffic.
 * - In modern era, outgoing results are stamped per the 2026-07-28
 *   schemas: `resultType: "complete"` on ping/tools-call results, plus
 *   `ttlMs: 0` and `cacheScope: "private"` on cacheable list/read
 *   results. Handler-supplied fields win over stamped defaults.
 * - Request ids are tracked as a FIFO queue per id (duplicate in-flight
 *   ids stamp in arrival order; each response consumes exactly one
 *   entry, including error responses). Server-originated requests are
 *   a separate id namespace and never consume client entries.
 */
export class DiscoverTransport implements Transport {
  private inner: Transport
  private handler: Transport["onmessage"]
  private modern = false
  private requestsById = new Map<string | number, TrackedRequest[]>()

  constructor(inner: Transport) {
    this.inner = inner
  }

  get onmessage(): Transport["onmessage"] {
    return this.handler
  }

  set onmessage(handler: Transport["onmessage"]) {
    this.handler = handler
    this.inner.onmessage = async (message) => {
      if (this.isDiscoverRequest(message)) {
        this.modern = true
        await this.inner
          .send({
            jsonrpc: "2.0",
            id: message.id,
            result: {
              supportedVersions: [MODERN_VERSION],
              capabilities: { prompts: {}, resources: {}, tools: {} },
              ttlMs: 0,
              cacheScope: "private",
              resultType: "complete",
            },
          })
          .catch(() => undefined)
        return
      }
      if (this.isRequest(message)) {
        this.track(message)
      }
      return this.handler?.(message)
    }
  }

  get onerror(): Transport["onerror"] {
    return this.inner.onerror
  }

  set onerror(handler: Transport["onerror"]) {
    this.inner.onerror = handler
  }

  get onclose(): Transport["onclose"] {
    return this.inner.onclose
  }

  set onclose(handler: Transport["onclose"]) {
    this.inner.onclose = handler
  }

  get sessionId(): string | undefined {
    return this.inner.sessionId
  }

  async start(): Promise<void> {
    await this.inner.start()
  }

  async close(): Promise<void> {
    this.requestsById.clear()
    this.modern = false
    await this.inner.close()
  }

  async send(message: JSONRPCMessage): Promise<void> {
    await this.inner.send(this.stamp(message))
  }

  private track(message: JSONRPCRequest): void {
    if (message.method === "initialize") {
      // Legacy (or fallback) negotiation: clear the latch so later
      // requests without a modern _meta are not stamped.
      this.modern = false
    }
    const metaVersion = (
      message.params?._meta as Record<string, unknown> | undefined
    )?.[PROTOCOL_VERSION_META_KEY]
    const modern =
      typeof metaVersion === "string"
        ? metaVersion === MODERN_VERSION
        : this.modern
    if (modern && message.method !== "initialize") this.modern = true
    const entry: TrackedRequest = { method: message.method, modern }
    const queue = this.requestsById.get(message.id)
    if (queue) {
      queue.push(entry)
    } else {
      if (this.requestsById.size >= MAX_TRACKED_IDS) this.requestsById.clear()
      this.requestsById.set(message.id, [entry])
    }
  }

  private consume(id: string | number): TrackedRequest | undefined {
    const queue = this.requestsById.get(id)
    if (!queue || queue.length === 0) return undefined
    const entry = queue.shift()
    if (queue.length === 0) this.requestsById.delete(id)
    return entry
  }

  private isRequest(
    message: JSONRPCMessage,
  ): message is JSONRPCRequest {
    return (
      "id" in message &&
      message.id !== undefined &&
      "method" in message &&
      message.method !== undefined
    )
  }

  private isResultResponse(
    message: JSONRPCMessage,
  ): message is ResultResponse {
    return (
      "id" in message &&
      message.id !== undefined &&
      "result" in message &&
      message.result !== undefined &&
      typeof message.result === "object"
    )
  }

  private isDiscoverRequest(
    message: JSONRPCMessage,
  ): message is JSONRPCRequest {
    return this.isRequest(message) && message.method === "server/discover"
  }

  private stamp(message: JSONRPCMessage): JSONRPCMessage {
    // Messages carrying a `method` are server-originated requests, a
    // separate id namespace — never consume client entries for them.
    if ("method" in message) return message
    if (!("id" in message) || message.id === undefined) return message
    // Consume exactly one entry per response (including errors) so the
    // map cannot leak or mis-stamp a later request reusing the id.
    const entry = this.consume(message.id)
    const modern = entry ? entry.modern : this.modern
    if (!modern) return message
    if (!this.isResultResponse(message)) return message
    const method = entry?.method
    const result = message.result
    if (method && CACHEABLE_METHODS.has(method)) {
      return {
        ...message,
        result: {
          ttlMs: 0,
          cacheScope: "private",
          resultType: "complete",
          ...result,
        },
      }
    }
    if (method === "tools/call" || method === "ping") {
      return {
        ...message,
        result: { resultType: "complete", ...result },
      }
    }
    return message
  }
}
