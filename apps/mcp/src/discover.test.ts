import assert from "node:assert/strict"
import { describe, test } from "node:test"
import type { Transport } from "@modelcontextprotocol/sdk/shared/transport.js"
import type { JSONRPCMessage } from "@modelcontextprotocol/sdk/types.js"
import { DiscoverTransport } from "./discover.js"

/** Minimal in-memory inner transport capturing everything the wrapper sends. */
class FakeTransport implements Transport {
  sent: JSONRPCMessage[] = []
  onmessage: Transport["onmessage"]
  onerror: Transport["onerror"]
  onclose: Transport["onclose"]
  async start(): Promise<void> {}
  async close(): Promise<void> {}
  async send(message: JSONRPCMessage): Promise<void> {
    this.sent.push(message)
  }
  /** Simulate a client -> server message arriving at the wrapper. */
  async receive(message: JSONRPCMessage): Promise<void> {
    await this.onmessage?.(message)
  }
}

function setup() {
  const inner = new FakeTransport()
  const transport = new DiscoverTransport(inner)
  const handled: string[] = []
  transport.onmessage = async (message) => {
    if (!("method" in message) || message.method === undefined) return
    handled.push(message.method)
    const result =
      message.method === "tools/list"
        ? { tools: [{ name: "x", description: "x", inputSchema: { type: "object" } }] }
        : {}
    const id = (message as { id?: string | number }).id
    if (id === undefined) return
    await transport.send({ jsonrpc: "2.0", id, result })
  }
  return { inner, transport, handled }
}

const modernMeta = {
  _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28" },
}

describe("DiscoverTransport", () => {
  test("answers server/discover without reaching the handler", async () => {
    const { inner, handled } = setup()
    await inner.receive({
      jsonrpc: "2.0",
      id: 1,
      method: "server/discover",
      params: { _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28" } },
    })
    assert.deepEqual(handled, [])
    const reply = inner.sent[0] as { result: Record<string, unknown> }
    assert.deepEqual(reply.result.supportedVersions, ["2026-07-28"])
    assert.equal(reply.result.resultType, "complete")
    assert.equal(reply.result.ttlMs, 0)
    assert.equal(reply.result.cacheScope, "private")
  })

  test("stamps modern tools/list with ttlMs/cacheScope/resultType", async () => {
    const { inner } = setup()
    await inner.receive({
      jsonrpc: "2.0",
      id: 1,
      method: "server/discover",
      params: modernMeta,
    })
    inner.sent.length = 0
    await inner.receive({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/list",
      params: modernMeta,
    })
    const reply = inner.sent[0] as { result: Record<string, unknown> }
    assert.equal(reply.result.resultType, "complete")
    assert.equal(reply.result.ttlMs, 0)
    assert.equal(reply.result.cacheScope, "private")
  })

  test("legacy initialize traffic stays unstamped", async () => {
    const { inner } = setup()
    await inner.receive({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-11-25",
        capabilities: {},
        clientInfo: { name: "probe", version: "0" },
      },
    })
    await inner.receive({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} })
    for (const sent of inner.sent) {
      if ("result" in sent && sent.result && typeof sent.result === "object") {
        assert.equal("resultType" in sent.result, false)
        assert.equal("ttlMs" in sent.result, false)
      }
    }
  })

  test("stamps modern tools/call with resultType only", async () => {
    const { inner } = setup()
    await inner.receive({
      jsonrpc: "2.0",
      id: 1,
      method: "server/discover",
      params: modernMeta,
    })
    inner.sent.length = 0
    await inner.receive({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name: "get_components", arguments: {}, ...modernMeta },
    })
    const reply = inner.sent[0] as { result: Record<string, unknown> }
    assert.equal(reply.result.resultType, "complete")
    assert.equal("ttlMs" in reply.result, false)
  })

  test("server-originated requests do not consume client id entries", async () => {
    const inner = new FakeTransport()
    const transport = new DiscoverTransport(inner)
    let releaseResponse: (() => Promise<void>) | undefined
    transport.onmessage = async (message) => {
      if (!("method" in message) || message.method === undefined) return
      if (message.method === "tools/list") {
        const id = (message as { id?: string | number }).id
        // Hold the response until the test releases it, so a
        // server-originated request reusing id 7 is sent BEFORE the
        // client response that the id->method entry belongs to.
        releaseResponse = async () => {
          if (id === undefined) return
          await transport.send({
            jsonrpc: "2.0",
            id,
            result: {
              tools: [
                { name: "x", description: "x", inputSchema: { type: "object" } },
              ],
            },
          })
        }
      }
    }
    await inner.receive({
      jsonrpc: "2.0",
      id: 99,
      method: "server/discover",
      params: modernMeta,
    })
    inner.sent.length = 0
    await inner.receive({
      jsonrpc: "2.0",
      id: 7,
      method: "tools/list",
      params: modernMeta,
    })
    // Server-originated request reusing client id 7 goes out first; it
    // must pass through unstamped and must not consume the client entry.
    await transport.send({
      jsonrpc: "2.0",
      id: 7,
      method: "sampling/createMessage",
      params: { messages: [] },
    } as JSONRPCMessage)
    const serverRequest = inner.sent.at(-1) as { result?: unknown }
    assert.equal(serverRequest.result, undefined)
    assert.ok(releaseResponse, "handler captured the tools/list response")
    await releaseResponse()
    const listReply = inner.sent.find(
      (m) => "result" in m && m.result && typeof m.result === "object" && "tools" in m.result,
    ) as { result: Record<string, unknown> } | undefined
    assert.equal(listReply?.result.resultType, "complete")
    assert.equal(listReply?.result.ttlMs, 0)
  })

  test("probe-then-legacy-initialize fallback stays unstamped", async () => {
    const { inner } = setup()
    await inner.receive({
      jsonrpc: "2.0",
      id: 1,
      method: "server/discover",
      params: modernMeta,
    })
    inner.sent.length = 0
    await inner.receive({
      jsonrpc: "2.0",
      id: 2,
      method: "initialize",
      params: {
        protocolVersion: "2025-11-25",
        capabilities: {},
        clientInfo: { name: "probe", version: "0" },
      },
    })
    await inner.receive({ jsonrpc: "2.0", id: 3, method: "tools/list", params: {} })
    for (const sent of inner.sent) {
      if ("result" in sent && sent.result && typeof sent.result === "object") {
        assert.equal("resultType" in sent.result, false, JSON.stringify(sent.result))
        assert.equal("ttlMs" in sent.result, false)
        assert.equal("cacheScope" in sent.result, false)
      }
    }
  })

  test("stamps ping and cacheable prompts/list in modern era", async () => {
    const { inner } = setup()
    await inner.receive({
      jsonrpc: "2.0",
      id: 1,
      method: "server/discover",
      params: modernMeta,
    })
    inner.sent.length = 0
    await inner.receive({
      jsonrpc: "2.0",
      id: 2,
      method: "ping",
      params: modernMeta,
    })
    const pingReply = inner.sent.at(-1) as { result: Record<string, unknown> }
    assert.equal(pingReply.result.resultType, "complete")
    await inner.receive({
      jsonrpc: "2.0",
      id: 3,
      method: "prompts/list",
      params: modernMeta,
    })
    const promptsReply = inner.sent.at(-1) as { result: Record<string, unknown> }
    assert.equal(promptsReply.result.resultType, "complete")
    assert.equal(promptsReply.result.ttlMs, 0)
    assert.equal(promptsReply.result.cacheScope, "private")
  })

  test("duplicate in-flight ids stamp in FIFO order; errors consume their entry", async () => {
    const inner = new FakeTransport()
    const transport = new DiscoverTransport(inner)
    const releases: Array<() => Promise<void>> = []
    transport.onmessage = async (message) => {
      if (!("method" in message) || message.method === undefined) return
      const id = (message as { id?: string | number }).id
      if (id === undefined) return
      const method = message.method
      releases.push(async () => {
        if (method === "tools/list") {
          await transport.send({
            jsonrpc: "2.0",
            id,
            result: { tools: [] },
          })
        } else if (method === "tools/call") {
          await transport.send({ jsonrpc: "2.0", id, result: { content: [] } })
        } else {
          await transport.send({
            jsonrpc: "2.0",
            id,
            error: { code: -32000, message: "boom" },
          } as JSONRPCMessage)
        }
      })
    }
    await inner.receive({
      jsonrpc: "2.0",
      id: 99,
      method: "server/discover",
      params: modernMeta,
    })
    inner.sent.length = 0
    // Same id 5 three times in flight: error, tools/list, tools/call.
    await inner.receive({ jsonrpc: "2.0", id: 5, method: "ping", params: modernMeta })
    await inner.receive({ jsonrpc: "2.0", id: 5, method: "tools/list", params: modernMeta })
    await inner.receive({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "x", arguments: {}, ...modernMeta },
    })
    for (const release of releases) await release()
    const results = inner.sent.filter(
      (m) => "result" in m && m.result && typeof m.result === "object",
    ) as Array<{ result: Record<string, unknown> }>
    assert.equal(results.length, 2)
    // The ping entry's held release emitted an error response; consuming
    // it must free the entry so the queued tools/list response (second)
    // still stamps with ttlMs, and tools/call (third) with resultType only.
    assert.equal(results[0]?.result.ttlMs, 0)
    assert.equal(results[0]?.result.resultType, "complete")
    assert.equal(results[1]?.result.resultType, "complete")
    assert.equal("ttlMs" in (results[1]?.result ?? {}), false)
  })

  test("inbound client responses to server requests are forwarded untouched", async () => {
    const inner = new FakeTransport()
    const transport = new DiscoverTransport(inner)
    const seen: JSONRPCMessage[] = []
    transport.onmessage = async (message) => {
      seen.push(message)
    }
    await inner.receive({
      jsonrpc: "2.0",
      id: 42,
      result: { model: "probe-model", stopReason: "endTurn" },
    } as JSONRPCMessage)
    assert.equal(seen.length, 1)
    assert.deepEqual(seen[0], {
      jsonrpc: "2.0",
      id: 42,
      result: { model: "probe-model", stopReason: "endTurn" },
    })
    assert.equal(inner.sent.length, 0)
  })
})
