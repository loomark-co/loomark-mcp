# Loomark MCP tools and annotations (for the ChatGPT review)

Source of truth: Saas-Markom `server/mcp/tools/*.ts`, annotations set centrally in
`server/mcp/server.ts` (checked against `origin/main` 175d9cb1, 19.12.2026). Tools are discovered
dynamically; this list is for the owner and for reviewer questions.

How annotations are set (server.ts):

- read tools: `readOnlyHint: true, destructiveHint: false, openWorldHint: false`
- write tools: `readOnlyHint: false, destructiveHint: <per tool>, idempotentHint: false, openWorldHint: false`

OpenAI rules used for the justification (https://developers.openai.com/apps-sdk/app-submission-guidelines,
https://developers.openai.com/plugins/deploy/app-review):

- `readOnlyHint: true` — "strictly fetches/looks up/lists/retrieves data and does not modify anything".
- `destructiveHint: false` for read-only tools; `true` for deletion, overwriting, cancellation,
  irreversible sends. "Being able to undo an action does not, by itself, justify `false`."
- `openWorldHint: false` when the tool is "limited to a bounded private account or workspace".

Every Loomark tool reads (or writes) only the signed-in user's own workspace through the same
row-level security as the web app, never the open web → `openWorldHint: false` for all.

## What the review account will see

Visibility depends on plan sections, enabled modules and the user's role (`visibleTools`).
Write tools are hidden unless the token has the `write` scope, the workspace switch is on and the
plan is paid — **keep writes off in the review workspace**, so the reviewer sees read tools only.
CRM tools are hidden while CRM is switched off (since 14.12.2026).

## Read tools (readOnlyHint true · destructiveHint false · openWorldHint false)

| Tool | Title | Why read-only / bounded | Module needed |
|---|---|---|---|
| `whoami` | Who am I | Returns the user, workspace settings, visible brands. No writes. | — |
| `list_modules` | List modules | Lists paid modules and on/off state. | — |
| `get_ad_performance` | Ad performance | Aggregates stored ad stats (spend, clicks, CTR, CPC, CPM). Does not call ad platforms for changes. | — |
| `compare_periods` | Compare periods | Computes deltas between two periods from stored data. | — |
| `get_ad_breakdown` | Campaign breakdown | Reads one campaign's ad groups and ads from stored data. | — |
| `find_anomalies` | Find anomalies | Rule-based computation over stored data. | — |
| `audit_ads` | Ad account audit | Runs rules over stored data and returns findings; changes nothing in ad accounts. | — |
| `get_attribution` | Attribution | Reads GA4/tracking conversions per campaign. | — |
| `get_sync_status` | Sync status | Reads last sync times and errors. | — |
| `get_dashboard` | Dashboard headline | Reads headline numbers. | — |
| `get_executive_summary` | Executive summary | Reads spend vs revenue per brand (admins/CEO/planners). | — |
| `get_site_metrics` | Website metrics | Reads stored GA4 / tracker metrics. | — |
| `get_search_console` | Search Console | Reads stored Search Console data. | — |
| `list_reports` | List saved reports | Lists saved report definitions. | — |
| `run_report` | Run a saved report | Builds a saved report in memory; the saved report and its schedule are not changed. | — |
| `list_briefs` | List briefs | Lists briefs the user can see. | — |
| `get_brief` | Get brief | Reads one brief. | — |
| `list_tasks` | List tasks | Lists tasks the user can see. | — |
| `get_task` | Get task | Reads one task. | — |
| `get_board` | Get board | Reads kanban boards and columns. | — |
| `get_team_load` | Get team load | Computes workload from open tasks. | — |
| `get_orders_summary` | Get orders summary | Reads stored store orders. | commerce |
| `get_profit` | Get store profit | Computes profit from stored orders and costs. | commerce |
| `get_cohorts` | Get customer cohorts | Computes cohorts from stored orders. | commerce |
| `get_tracking_stats` | Tracking: site traffic and conversions | Reads stored tracking aggregates. | tracking |
| `get_journeys` | Tracking: journey funnels | Reads aggregates only, no visitor ids. | tracking |
| `get_paths` | Tracking: conversion paths | Reads aggregates only, no visitor ids. | tracking |
| `list_tracking_links` | Tracking: links | Reads tracking link stats. | tracking |
| `get_ai_search_mentions` | AI search: brand visibility in AI answers | Reads **stored** answers; explicitly does not start a new collection. | ai_search |
| `get_search_demand` | Search demand: Google search volumes | Reads stored volumes; does not trigger collection. | search_demand |
| `get_keywords` | Keywords: brand keyword planner | Reads the last stored refresh. | keywords |
| `get_gbp_stats` | Google Business Profile: store stats | Reads stored GBP stats. | gbp |
| `search` *(being added)* | Search | Searches what the user can see in the workspace; returns ids, titles, deep links. | — |
| `fetch` *(being added)* | Fetch | Returns a plain-text summary of one item found by `search`. | — |

Hidden while CRM is off (read-only as well): `search_contacts`, `get_contact`, `list_deals`,
`get_pipeline`, `get_crm_analytics`.

`search` / `fetch` follow the shape OpenAI uses for company-knowledge / deep-research connectors
(`{results:[{id,title,url}]}` and `{id,title,text,url,metadata}`). They are developed in a separate
Saas-Markom PR; update this table and test case 6 after it is merged.

## Write tools (not visible to the review account)

| Tool | Current annotations | What it changes | Recommendation before enabling writes for ChatGPT users |
|---|---|---|---|
| `create_tasks` | readOnly false · destructive false | creates new tasks | keep `false` (creates new items, overwrites nothing) |
| `create_brief` | readOnly false · destructive false | creates a brief draft | keep `false` |
| `update_task` | readOnly false · destructive false | overwrites title, description, priority, due date, assignee | set `destructiveHint: true` — OpenAI lists *overwriting* as destructive |
| `set_task_status` | readOnly false · destructive false | overwrites the task status | consider `true` (overwrite; undo does not justify `false`) |
| `add_task_comment` | readOnly false · destructive false | adds a comment, participants are notified | consider `true` (notification is an outbound send that cannot be recalled) |
| `add_brief_comment` | readOnly false · destructive false | adds a comment | same as above |

All write tools already work in two calls (preview → user confirms → `confirm_token`). OpenAI keeps
new tools unavailable until approved ("New tools stay unavailable until approved"), so if writes are
ever shown in ChatGPT they need a separate review — fix the annotations in Saas-Markom first.

## Output

Tools return JSON in a text content block (no `structuredContent` yet, except `search`/`fetch`).
OpenAI does not require `structuredContent` for UI-less apps; it requires that responses contain
"only data directly relevant to the user's request" (§6.4). Personal identifiers: task tools return
assignee names/emails — in the review workspace the demo team uses fictional `@demo.invalid`
addresses; also switch on **Settings → AI agents → "Hide emails and phone numbers from agents"** in the review workspace.
