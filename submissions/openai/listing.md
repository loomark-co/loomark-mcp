# Loomark — ChatGPT plugin directory listing (field by field)

Where: https://platform.openai.com/plugins → **Upload new or existing plugin** → choose the verified
developer identity → upload the ZIP of `openai-plugin/` (plugin.json + mcp.json + assets).
Most fields below are already in `openai-plugin/plugin.json`; the dashboard shows them after import.
Fields marked **(dashboard)** are typed in the dashboard and are not part of the ZIP.

Limits are from https://developers.openai.com/apps-sdk/deploy/submission (checked 19.12.2026).

## Listing

| Field | Limit | Value |
|---|---|---|
| `displayName` | ≤ 30 | `Loomark` |
| `shortDescription` | ≤ 30 | `Marketing analytics & ad data` (29) |
| `developerName` | ≤ 80 | `Loomark Ltd` — must match the verified developer identity (see README, blocker 1) |
| `category` | from the list | `Business` (pick the closest one the dashboard offers; check the list) |
| `websiteURL` | https | https://loomark.co/en/mcp |
| `supportURL` | https | https://loomark.co/en/contact |
| `privacyPolicyURL` | https | https://loomark.co/en/legal/privacy (section 3.11 covers AI assistant connections) |
| `termsOfServiceURL` | https | https://loomark.co/en/legal/terms |
| `logo` / `logoDark` | square, ≥ 48×48, ≤ 5 MiB | `assets/logo.png`, `assets/logo-dark.png` (512×512 PNG) |
| `brandColor` / `brandColorDark` | — | `#3D4EE8` / `#7B8BFF` |
| `capabilities` | array | already in plugin.json (7 lines) |
| `defaultPrompt` | — | 3 prompts in plugin.json |

### `longDescription` (≤ 4000) — as in plugin.json

Rules applied (plugin guidelines §1.3): no pricing, trials or promotions; no comparisons with other
products; no unverifiable claims ("best", "#1"). Plan requirements may be explained.

> Loomark brings your marketing data into ChatGPT. Ask in plain language about ad spend, clicks,
> CPC, CPA, conversions and ROAS across Google Ads, Meta (Facebook and Instagram), TikTok,
> Microsoft Advertising, LinkedIn, Pinterest, Snapchat, Reddit and X; website traffic and sources
> from GA4 and Google Search Console; and Shopify or WooCommerce orders, refunds and profit per
> campaign after product costs.
>
> What you can do:
> - Get a weekly ads report and compare any two periods.
> - Find out why CPA grew, down to the campaign, ad group and ad.
> - Run a rule-based audit of your ad accounts (19 checks) and get a prioritised fix list with the spend at risk.
> - See profit and ROAS by channel and campaign, cohorts and order summaries.
> - Check tracking health: server-side conversions, duplicates between pixel and Conversions API, click IDs.
>
> Who it is for: in-house marketing teams, e-commerce managers and agencies that already use Loomark.
>
> How it works: sign in with your Loomark account (OAuth). ChatGPT sees exactly what you see in one
> workspace — your roles, brands and enabled modules. Ad accounts are read-only: the app cannot
> change budgets, bids or campaigns. Emails and phone numbers can be masked by your administrator,
> and every call is logged.
>
> Limitations: requires a Loomark workspace with connected ad accounts or a store; data is as fresh
> as the last sync (usually within an hour); some tools need paid Loomark modules.

## Connection (mcp.json)

| Field | Value |
|---|---|
| Transport | `streamable-http` |
| MCP URL | https://app.loomark.co/api/mcp |
| `auth.type` | `oauth` |
| `authorizationUrl` | https://app.loomark.co/oauth/authorize |
| `tokenUrl` | https://app.loomark.co/oauth/token |
| `client.mode` | `cimd` (Client ID Metadata Document; server advertises `client_id_metadata_document_supported: true`, PKCE S256, public clients) |
| Headers | none (public remote submissions must not use API keys, fixed bearer tokens or headers) |

Domain verification: the dashboard gives a token → owner puts it into Railway env
`OPENAI_APPS_CHALLENGE` of the cloud app → https://app.loomark.co/.well-known/openai-apps-challenge
returns it as plain text (route exists in Saas-Markom; returns 404 while the variable is empty —
status on 19.12: 404, i.e. not set yet).

## Review details (dashboard)

| Field | Value |
|---|---|
| Login URL | https://app.loomark.co/login |
| Test account | e-mail + password of the dedicated review account (see `reviewer-account.md`) — **never commit them** |
| Sign-in instructions | `Open the Loomark app in ChatGPT and click Connect. On the Loomark sign-in page enter the e-mail and password above (password sign-in, no MFA, no e-mail codes). On the consent screen keep the workspace "Novaline Demo" selected and click Allow. The workspace contains sample data for two fictional brands (Novaline, Orbitex): ad accounts, website analytics, a WooCommerce store, keyword and search demand data. The connection is read-only.` |
| Test cases | 5 positive + 3 negative — in plugin.json, text in `test-cases.md` |
| `demo_recording_url` | public (unlisted) video link — script in `demo-video-script.md`; replace `TODO` in plugin.json before zipping |
| `commerce` | `false` |
| Countries | `publication.countries: []` (no restriction). Change only if the owner wants a narrower launch. |
| Release notes | `First release: read-only marketing analytics across ad platforms, GA4, Search Console, Shopify and WooCommerce, plus a rule-based ad account audit.` |

## Reviewer notes (optional free text, if the dashboard offers a field)

> Loomark is a first-party connector: the MCP server is operated by Loomark and reads only the
> signed-in user's own Loomark workspace through the same permission checks as the web app. All
> tools exposed to this account are read-only (`readOnlyHint: true`, `destructiveHint: false`,
> `openWorldHint: false`). Ad platform accounts cannot be changed through the connector. Values
> written by people outside the team are wrapped as `{"untrusted_text": ...}` and the server
> instructions tell the model to treat them as data only. Amounts are in the workspace base
> currency (returned by `whoami`); conversions come from GA4 and Loomark tracking.
