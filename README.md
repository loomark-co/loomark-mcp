# Loomark MCP server

[![npm](https://img.shields.io/npm/v/@loomark/mcp)](https://www.npmjs.com/package/@loomark/mcp)
[![Loomark MCP connector](https://glama.ai/mcp/connectors/co.loomark/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/co.loomark/mcp)
[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-co.loomark%2Fmcp-blue)](https://registry.modelcontextprotocol.io/v0.1/servers?search=co.loomark/mcp)

Official MCP server for [Loomark](https://loomark.co/en/mcp) — marketing analytics for
advertisers and e-commerce teams. Ask Claude, ChatGPT, Cursor or any MCP client about your
ad spend, conversions, store profit and tracking across Google Ads, Meta, GA4, Shopify,
WooCommerce and other channels.

**Example questions**

- "Which campaigns lost money last week after product costs and shipping?"
- "Compare ROAS by channel for November and explain the change."
- "Audit my Google Ads and Meta accounts and list the top 5 fixes."
- "Are server-side conversions reaching Meta and Google without duplicates?"

Access is read-only. The assistant sees exactly what you see in one workspace: your
roles, brands and enabled modules.

## Two ways to connect

| Option | When to use | How |
|---|---|---|
| **Remote server** (recommended) | Claude (web, desktop, mobile), ChatGPT, Cursor and other clients with remote MCP | Add `https://app.loomark.co/api/mcp` as a custom connector and sign in with OAuth. In Claude it is also listed in the Connectors directory. |
| **Local bridge** (`@loomark/mcp`, this repo) | Clients that only start MCP servers as a local process | `npx -y @loomark/mcp` with a personal token, see below. |

Setup guides: [Claude](https://loomark.co/en/integrations/claude) ·
[ChatGPT](https://loomark.co/en/integrations/chatgpt) ·
[Cursor](https://loomark.co/en/integrations/cursor) ·
[Docs](https://loomark.co/en/docs/ai-assistants-mcp)

## Local bridge

`loomark-mcp` is a thin bridge: it reads MCP messages on stdin, forwards them to the
Loomark MCP endpoint (`/api/mcp`, Streamable HTTP) with your personal token and writes the
responses to stdout. Tools, resources and prompts come from the server, so the bridge does
not need updates when Loomark adds tools.

### Requirements

- Node.js 18 or newer.
- A personal token: in Loomark open **Settings → AI agents** and create a token
  (`lmk_…`). The token is shown once. An administrator can turn agent access off for the
  workspace.

### Environment variables

| Variable        | Required | Default                  | Meaning                                                    |
|-----------------|----------|--------------------------|------------------------------------------------------------|
| `LOOMARK_TOKEN` | yes      | —                        | Personal token `lmk_…`.                                    |
| `LOOMARK_URL`   | no       | `https://app.loomark.co` | Address of your Loomark. Self-hosted (Enterprise): your own domain. |

### Claude Desktop

Settings → Developer → Edit Config (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "loomark": {
      "command": "npx",
      "args": ["-y", "@loomark/mcp"],
      "env": {
        "LOOMARK_TOKEN": "lmk_your_token",
        "LOOMARK_URL": "https://app.loomark.co"
      }
    }
  }
}
```

Restart Claude Desktop. The Loomark tools appear in the tools menu of a new chat.

### Cursor

`~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` in a project:

```json
{
  "mcpServers": {
    "loomark": {
      "command": "npx",
      "args": ["-y", "@loomark/mcp"],
      "env": {
        "LOOMARK_TOKEN": "lmk_your_token"
      }
    }
  }
}
```

Do not commit a project file that contains the token.

### Clients with remote MCP support

If your client can connect to a remote MCP server over HTTP, you do not need this
package: point it at `https://app.loomark.co/api/mcp` with the header
`Authorization: Bearer lmk_…`.

### Run from a checkout

```sh
cd packages/loomark-mcp
npm install
LOOMARK_TOKEN=lmk_… LOOMARK_URL=http://localhost:3000 node bin/loomark-mcp.mjs
```

The process speaks MCP on stdin/stdout; diagnostics go to stderr.

### Errors

Failed HTTP requests are returned to the client as JSON-RPC errors with the server's reason:

| Reason                | What to do                                                    |
|-----------------------|---------------------------------------------------------------|
| `missing_token`, `invalid_token` | Check `LOOMARK_TOKEN`; the token may be revoked or expired. |
| `agents_disabled`     | An administrator turned AI agents off for the workspace.      |
| `workspace_suspended` | The cloud workspace is suspended.                             |
| `rate_limited`        | Too many calls per minute for your plan; retry in a minute.   |

## Security

Report vulnerabilities to info@loomark.co. Never commit a config file that contains your
token; tokens can be revoked in Loomark under **Settings → AI agents**.

## License

MIT © Loomark Ltd
