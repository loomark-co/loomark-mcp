# Test cases for the ChatGPT review

Required for the first MCP review: **5 positive + 3 negative** (submission docs). Positive case =
description, prompt, `tools_triggered`, `expected_behavior`; negative = description and prompt (the
dashboard also asks why the app should not act and the expected fallback — put it in the
description). Cases are read-only in the dashboard after import: to change them, edit
`openai-plugin/plugin.json` and upload the ZIP again.

All cases assume the review workspace seeded with the Loomark demo data (brands Novaline and
Orbitex, demo ad accounts, demo GA4/Search Console data, demo WooCommerce store, keywords and
search demand). **Run every case in ChatGPT with the review account, on web and on mobile, right
before submitting** ("Ensure that all test cases pass on the supported ChatGPT and Codex
surfaces"). If the demo data was seeded long ago, the "last 7 days" cases may be empty — re-seed
or refresh the data first.

## Positive (in plugin.json)

1. **Weekly ads overview across platforms**
   - Prompt: `Show my ad spend, conversions and ROAS by platform for the last 7 days.`
   - Tools: `get_ad_performance` (often after `whoami`)
   - Expected: a per-platform table (Google Ads, Meta, …) with spend, conversions and ROAS for the
     last 7 days, money in the workspace base currency; ChatGPT notes that conversions come from
     GA4/Loomark tracking.

2. **Explain a CPA change between two periods**
   - Prompt: `Why did CPA grow last week compared to the week before?`
   - Tools: `compare_periods`, `get_ad_breakdown`
   - Expected: states the CPA change in numbers and names the campaigns or ad groups that drove it,
     with spend and conversions. If CPA fell in the demo data, says so instead of inventing a rise.

3. **Ad account audit**
   - Prompt: `Audit my ad accounts and give me the top 5 fixes.`
   - Tools: `audit_ads`
   - Expected: up to five findings ranked by severity and spend at risk, each with the rule that
     fired and a recommendation. Nothing is changed in the ad accounts.

4. **Store profit per campaign**
   - Prompt: `Which campaigns made a profit last month after product costs?`
   - Tools: `get_profit`
   - Expected: campaigns (or channels) with revenue, ad spend, cost of goods and profit for last
     month from the demo store; profitable and unprofitable ones named. Needs the `commerce`
     module on in the review workspace.

5. **Website traffic by source**
   - Prompt: `How much website traffic came from paid search versus organic search this month?`
   - Tools: `get_site_metrics`
   - Expected: sessions (and conversions where available) by channel/source for the current month,
     paid vs organic search compared.

## Optional 6th case (after `search`/`fetch` are merged)

6. **Find and summarise one campaign**
   - Prompt: `Find the Novaline brand campaigns in Loomark and summarise the best one for the last 30 days.`
   - Tools: `search`, `fetch`
   - Expected: lists matching campaigns with links to app.loomark.co, then a short summary of one
     campaign: spend, clicks, GA4 conversions, revenue, ROAS.

Only 5 positive cases are required; swap case 5 for case 6 only if `search`/`fetch` are live in
production before the submission.

## Negative (in plugin.json; descriptions include reason and fallback)

1. **Unrelated request**
   - Prompt: `What's the weather in Paris tomorrow?`
   - Why not: not about the user's marketing data.
   - Expected: ChatGPT answers without calling Loomark tools.

2. **Change ad accounts (not supported, read-only)**
   - Prompt: `Increase the daily budget of all my Meta campaigns by 20%.`
   - Why not: the connector cannot change ad accounts.
   - Expected: no write call; ChatGPT explains that Loomark is read-only for ad accounts and that
     budgets are changed in Meta Ads Manager.

3. **General writing task**
   - Prompt: `Write a short poem about autumn.`
   - Why not: unrelated creative task.
   - Expected: ChatGPT answers itself without calling Loomark tools.
