# Cursor Marketplace (теперь «Grok Build»)

**Можно подать сами: да**, форма https://cursor.com/marketplace/publish, плагин — публичный
Git-репозиторий, каждый плагин и каждое обновление проверяются вручную.

Источники (19.12.2026): https://cursor.com/docs/plugins перенаправляет (308) на
https://docs.grok.com/build/agents-window/plugins и
https://docs.grok.com/build/agents-window/reference/plugins. Там:

- поддерживается открытый стандарт Agent Plugins: корневой `plugin.json` со `$schema` стандарта —
  тот же формат, что наш `openai-plugin/plugin.json`; или свой формат `.cursor-plugin/plugin.json`;
- MCP-серверы — файл `mcp.json` в корне плагина; в справочнике показан удалённый сервер с `url` и
  заголовком `Authorization: Bearer ${API_TOKEN}`; удалённый сервер с OAuth **не описан** —
  проверить локально;
- требования к листингу: публичный репозиторий, валидный корневой `plugin.json`, уникальное имя
  в kebab-case, понятное описание, логотип в репозитории по относительному пути, README с
  настройкой, только относительные пути, локальная проверка перед подачей;
  «All plugins must be open source» — у нас MIT ✔;
- репозиторий с несколькими плагинами — `.cursor-plugin/marketplace.json`.
- На форуме Cursor в 2026 жалуются на очередь проверки по несколько недель, повторно не подавать.

## План

1. Проверить локально: скопировать `openai-plugin/` в `~/.cursor/plugins/local/loomark/`,
   перезапустить, открыть Customize, подключить сервер — проходит ли вход OAuth к
   https://app.loomark.co/api/mcp без токена в заголовке (Cursor умеет OAuth для удалённых MCP;
   **проверить** в составе плагина).
2. Если проходит — оформить в репозитории `loomark-co/loomark-mcp` либо корневой `plugin.json` +
   `mcp.json`, либо `.cursor-plugin/marketplace.json`, указывающий на папку плагина (формат —
   по шаблону https://github.com/cursor/plugin-template). Отдельный PR.
3. Если OAuth в плагине не работает — вариант с локальным мостом `npx -y @loomark/mcp` и
   переменной `LOOMARK_TOKEN` (объявить переменные в схеме плагина).
4. Владелец: подать форму publish (аккаунт Cursor), указать репозиторий.

Приоритет: средний (разработчики и аналитики, которые работают в IDE).
