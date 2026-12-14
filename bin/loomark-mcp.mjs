#!/usr/bin/env node
/**
 * loomark-mcp — stdio ↔ Streamable HTTP bridge for the Loomark MCP server.
 *
 * Local MCP clients (Claude Desktop, Cursor, …) start this process and talk JSON-RPC over
 * stdin/stdout. Every message is forwarded as-is to `${LOOMARK_URL}/api/mcp` with the
 * personal token, and every response is written back to stdout. Tools, resources and
 * prompts all come from the server; nothing is cached here.
 *
 * Env:
 *   LOOMARK_TOKEN  personal token `lmk_…` (Settings → AI agents), required
 *   LOOMARK_URL    workspace address, default https://app.loomark.co
 *
 * stdout carries protocol messages only: all diagnostics go to stderr.
 */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const VERSION = "0.1.0";
const DEFAULT_URL = "https://app.loomark.co";

const log = (...args) => console.error("[loomark-mcp]", ...args);

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  console.log(VERSION);
  process.exit(0);
}
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log("Usage: LOOMARK_TOKEN=lmk_... [LOOMARK_URL=https://app.loomark.co] loomark-mcp");
  process.exit(0);
}

const token = (process.env.LOOMARK_TOKEN ?? "").trim();
if (!token) {
  log("LOOMARK_TOKEN is not set. Create a token in Loomark: Settings → AI agents.");
  process.exit(1);
}

let endpoint;
try {
  const base = (process.env.LOOMARK_URL ?? "").trim() || DEFAULT_URL;
  endpoint = new URL("/api/mcp", base.endsWith("/") ? base : `${base}/`);
} catch {
  log(`LOOMARK_URL is not a valid URL: ${process.env.LOOMARK_URL}`);
  process.exit(1);
}

const remote = new StreamableHTTPClientTransport(endpoint, {
  requestInit: {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": `loomark-mcp/${VERSION}`,
    },
  },
});
const local = new StdioServerTransport();

/** Ids of initialize requests: their result carries the protocol version for the HTTP header. */
const initializeIds = new Set();
/** Requests still waiting for a response: on stdin end we let them finish first. */
const pending = new Set();
let inputEnded = false;

/** Turn an HTTP failure into a JSON-RPC error so the client does not wait forever. */
function failRequest(message, error) {
  if (message.id === undefined || !("method" in message)) return;
  settle(message.id);
  const text = error instanceof Error ? error.message : String(error);
  local
    .send({
      jsonrpc: "2.0",
      id: message.id,
      error: { code: -32000, message: `Loomark request failed: ${text}` },
    })
    .catch(() => {});
}

local.onmessage = (message) => {
  if (message.method === "initialize" && message.id !== undefined) initializeIds.add(message.id);
  if (message.method && message.id !== undefined) pending.add(message.id);
  // The transport already reports the failure to onerror (stderr); the client gets a JSON-RPC error.
  remote.send(message).catch((error) => failRequest(message, error));
};

remote.onmessage = (message) => {
  if (message.id !== undefined && initializeIds.delete(message.id) && message.result?.protocolVersion) {
    remote.setProtocolVersion(message.result.protocolVersion);
  }
  local
    .send(message)
    .catch((error) => log("stdout write failed:", error?.message ?? error))
    .finally(() => message.id !== undefined && settle(message.id));
};

function settle(id) {
  pending.delete(id);
  if (inputEnded && pending.size === 0) void shutdown(0);
}

remote.onerror = (error) => log("http:", error?.message ?? error);
local.onerror = (error) => log("stdio:", error?.message ?? error);

let closing = false;
async function shutdown(code = 0) {
  if (closing) return;
  closing = true;
  await Promise.allSettled([remote.close(), local.close()]);
  process.exit(code);
}
/** stdin closed (client exited or a piped script ended): answer what is in flight, then exit. */
function endOfInput() {
  inputEnded = true;
  if (pending.size === 0) void shutdown(0);
  else setTimeout(() => void shutdown(0), 60_000).unref();
}
local.onclose = endOfInput;
process.stdin.on("end", endOfInput);
process.on("SIGINT", () => void shutdown(0));
process.on("SIGTERM", () => void shutdown(0));

await remote.start();
await local.start();
log(`connected to ${endpoint.origin}`);
