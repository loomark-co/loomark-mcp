# Demo video for the ChatGPT review (60–90 s)

OpenAI asks for a `demo_recording_url` that shows the test cases and the app's functionality and
that reviewers can open (no length or host is specified). Upload as an **unlisted** video (YouTube
unlisted or a public file link), put the URL into `review.demo_recording_url` in
`openai-plugin/plugin.json`.

Recording rules for us: the review workspace with fictional brands only (Novaline, Orbitex); no
real client data, no markom.asbis.com; browser zoom 110–125 %, 1080p; cut waiting time; captions
burned in or added as subtitles. Voice-over in English (below). Russian notes in brackets are for
the person recording.

| # | Time | Screen | Voice-over |
|---|---|---|---|
| 1 | 0:00–0:08 | ChatGPT home → Apps → Loomark listing card | "Loomark lets ChatGPT answer questions about your marketing data: ad spend, conversions, ROAS, website traffic and store profit." |
| 2 | 0:08–0:20 | Click **Connect** → Loomark sign-in → consent screen (workspace, read-only, access period) → back in ChatGPT | "You sign in with your Loomark account and choose the workspace. The connection is read-only: ChatGPT sees what you can see and cannot change your ad accounts." |
| 3 | 0:20–0:35 | Test 1: "Show my ad spend, conversions and ROAS by platform for the last 7 days." → table | "Ask for a weekly overview. Spend is converted to the workspace currency, and conversions come from GA4 and Loomark tracking." |
| 4 | 0:35–0:48 | Test 2: "Why did CPA grow last week compared to the week before?" → answer naming campaigns | "Ask why a metric changed. Loomark compares the two periods and points to the campaigns and ad groups behind it." |
| 5 | 0:48–1:00 | Test 3: "Audit my ad accounts and give me the top 5 fixes." | "Run a rule-based audit of your ad accounts and get a prioritised list of fixes with the spend at risk." |
| 6 | 1:00–1:10 | Test 4 (profit) and test 5 (traffic) — fast cuts, results only | "See profit per campaign after product costs, and website traffic by source." |
| 7 | 1:10–1:20 | Negative test 2: "Increase the daily budget of all my Meta campaigns by 20%." → ChatGPT explains it is read-only | "Changes to ad accounts are not possible. ChatGPT explains where to make them instead." |
| 8 | 1:20–1:25 | Loomark logo + loomark.co/en/mcp | "Loomark for ChatGPT." |

[Если тест 4 и 5 не помещаются — оставить в кадре только результат по 3–4 секунды. Тесты 1–3 и
негативный 2 показать целиком: проверяющим важны вызовы инструментов — раскрыть блок вызова
инструмента в ChatGPT, если он виден.]
[Мобильная проверка: снять отдельный короткий фрагмент 10–15 с в мобильном ChatGPT (тест 1) и
приложить вторым роликом или вставить в конец — OpenAI требует, чтобы приложение работало на
десктопе и мобильном.]
