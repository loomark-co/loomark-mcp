# Loomark MCP server

[![npm](https://img.shields.io/npm/v/@loomark/mcp)](https://www.npmjs.com/package/@loomark/mcp)
[![Loomark MCP server on Glama](https://glama.ai/mcp/servers/loomark-co/loomark-mcp/badges/score.svg)](https://glama.ai/mcp/servers/loomark-co/loomark-mcp)
[![Loomark MCP connector](https://glama.ai/mcp/connectors/co.loomark/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/co.loomark/mcp)
[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-co.loomark%2Fmcp-blue)](https://registry.modelcontextprotocol.io/v0.1/servers?search=co.loomark/mcp)
[![mcptry](https://mcptry.com/badge/co.loomark/mcp)](https://mcptry.com/servers/co.loomark/mcp)
[![Loomark MCP server](https://mcprush.com/badge/loomark-mcp/compact.svg)](https://mcprush.com/to/loomark-mcp?ref=badge)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/loomark-co/loomark-mcp)

Official MCP server for [Loomark](https://loomark.co/en/mcp) — marketing analytics for
advertisers and e-commerce teams. Ask Claude, ChatGPT, Cursor or any MCP client about your
ad spend, ROAS, CPA, conversions, store profit and tracking across Google Ads, Meta,
TikTok, Microsoft, LinkedIn, GA4, Search Console, Shopify, WooCommerce and other channels.

**Data it can read**

| Area | Sources |
|---|---|
| Advertising | Google Ads, Meta Ads (Facebook, Instagram), TikTok Ads, Microsoft Advertising (Bing), LinkedIn Ads, Pinterest Ads, Snapchat Ads, Reddit Ads, X Ads, ChatGPT Ads |
| Website and search | Google Analytics 4 (GA4), Google Search Console, Google Business Profile, search demand, AI search visibility (brand mentions in AI answers), first-party tracking, attribution and customer journeys |
| E-commerce | Shopify and WooCommerce — orders, refunds, product costs, cohorts, profit per campaign; tracking also on Magento, PrestaShop, OpenCart, Wix |
| Leads and CRM | WordPress and form plugins, Tilda, Webflow, Typeform, CRM via API, offline conversions |
| Conversions | Server-side tracking, Meta Conversions API, Google Ads enhanced and offline conversions, TikTok Events API, click IDs (gclid, fbclid, ttclid, msclkid) |

Tools cover spend, clicks, CPC, CPA, ROAS and profit by channel, campaign and ad;
website traffic and sources; store orders and cohorts; tracking health and duplicate
conversions; and a 19-rule **ad account audit** with a prioritised fix list. Prompts
include a weekly ads report, "why did CPA grow" and budget reallocation.

**Example questions**

- "Which campaigns lost money last week after product costs and shipping?"
- "Compare ROAS by channel for November and explain the change."
- "Audit my Google Ads and Meta accounts and list the top 5 fixes."
- "Are server-side conversions reaching Meta and Google without duplicates?"

Ad accounts are read-only. The only changes an assistant can make are to Loomark tasks and
briefs, off by default, previewed before they apply and written to the audit log. The
assistant sees exactly what you see in one workspace: your roles, brands and enabled modules.

## Try it on Glama

The [Loomark MCP server listing on Glama](https://glama.ai/mcp/servers/loomark-co/loomark-mcp)
lets you browse the server's tools, check its quality score and test it online with the
[MCP Inspector](https://glama.ai/mcp/inspector) before installing anything.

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
