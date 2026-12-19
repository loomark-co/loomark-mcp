# Подача коннектора Loomark в каталоги AI-ассистентов

Состояние на 19.12.2026. В папках — тексты, черновики файлов и чек-листы. Ничего не подано,
учётки не созданы. Удалённый сервер: https://app.loomark.co/api/mcp (OAuth 2.1: DCR, CIMD, PKCE).

| Площадка | Можно ли подать | Как | Что нужно от владельца | Источник | Приоритет |
|---|---|---|---|---|---|
| [ChatGPT (OpenAI)](openai/) | да | platform.openai.com/plugins → ZIP `openai-plugin/` + Review details | верификация (компания или физлицо — см. блокер), учётка проверяющих с демо-данными, видео, токен домена в Railway | [submission](https://developers.openai.com/apps-sdk/deploy/submission), [guidelines](https://developers.openai.com/apps-sdk/app-submission-guidelines) | 1 |
| [Microsoft 365 Copilot](microsoft-365-copilot/) | да | Partner Center, пакет готовит агент wc-msft | аккаунт Partner Center, тестовая учётка | общий файл волны | 1 |
| [Google Gemini (Connected Apps)](gemini-connected-apps/) | да, через заявку на превью | interest form → Google Connected Console → проверка | заполнить форму, принять ToS, выбрать категорию | [connected-apps/mcp](https://developers.google.com/connected-apps/mcp), [prerequisites](https://developers.google.com/connected-apps/gpc/prerequisites) | 2 |
| [Docker MCP Catalog](docker-mcp-catalog/) | да | PR в docker/mcp-registry (`task remote-wizard`) | разрешить PR от аккаунта | [CONTRIBUTING](https://github.com/docker/mcp-registry/blob/main/CONTRIBUTING.md) | 2 |
| [Cursor Marketplace / Grok Build](cursor-marketplace/) | да | cursor.com/marketplace/publish, плагин в публичном репозитории | подать форму; сначала проверим плагин локально | [plugins](https://docs.grok.com/build/agents-window/plugins) | 2 |
| [Gemini CLI](gemini-cli/) | да, автоматически | `gemini-extension.json` в корне репо + тема `gemini-cli-extension` | добавить тему в About репозитория | [releasing](https://geminicli.com/docs/extensions/releasing/) | 3 |
| [Mistral Le Chat](mistral-le-chat/) | нет публичной подачи | пользователи — Custom MCP Connector (OAuth 2.1 + DCR); каталог — письмо | письмо через Contact us (текст готов) | [MCP connectors](https://docs.mistral.ai/le-chat/knowledge-integrations/connectors/mcp-connectors) | 3 |
| [Perplexity](perplexity/) | нет публичной подачи | пользовательские коннекторы (Pro/Max/Enterprise); для Agent API — письмо | письмо api@perplexity.ai | [Agent API connectors](https://docs.perplexity.ai/docs/agent-api/tools/connectors) | 4 |
| [mcpservers.org](mcpservers-org/) | да, бесплатно | форма /submit, проверка до 2 недель | отправить форму | [submit](https://mcpservers.org/submit) | 4 |
| [Cline Marketplace](cline-marketplace/) | да, но очередь ~4 500 заявок | issue по шаблону | разрешить issue, логотип 400×400 | [template](https://github.com/cline/mcp-marketplace/blob/main/.github/ISSUE_TEMPLATE/mcp-server-submission.yml) | 5 |
| [Grok (xAI)](grok/) | каталога для вендоров нет | пользователи добавляют Custom connector; запрос — через продажи xAI | по желанию — форма enquire | [Grok connectors](https://docs.x.ai/grok/connectors) | 5 |
| [GitHub MCP Registry, PulseMCP, LobeHub](other-catalogs/) | своей подачи нет / пауза | берут из официального MCP Registry | ничего | см. папку | — |

Уже сделано: Claude Directory (одобрен 14.12), официальный MCP Registry (`co.loomark/mcp`), Glama,
mcptry, PR в awesome-remote-mcp-servers. Отказались: mcp.so (платно), Smithery (закрыт).

Общие материалы для всех заявок: иконка 512×512 — `openai-plugin/assets/logo.png`; тексты —
`openai/listing.md`; тест-промпты — `openai/test-cases.md`; учётка проверяющих —
`openai/reviewer-account.md` (одна на все площадки).
