#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { DiscoverTransport } from "./discover.js"
import { server } from "./server.js"
import { initializeTools } from "./tools/index.js"

async function main() {
  await initializeTools(server, {
    apiKey: process.env.CHAKRA_PRO_API_KEY,
  })

  // DiscoverTransport adds MCP 2026-07-28 server/discover support so
  // modern clients can pool/share this connection across directories
  // instead of spawning one stdio process per directory.
  const transport = new DiscoverTransport(new StdioServerTransport())
  await server.connect(transport)
}

main().catch((error) => {
  console.error("Fatal error in main():", error)
  process.exit(1)
})
