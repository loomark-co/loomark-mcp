# Docker MCP Catalog (Docker Desktop → MCP Toolkit)

**Можно подать сами: да**, pull request в https://github.com/docker/mcp-registry.

Источник: https://raw.githubusercontent.com/docker/mcp-registry/main/CONTRIBUTING.md (19.12.2026):

- удалённый сервер: папка `servers/<name>/` с `server.yaml` (`type: remote`,
  `remote.transport_type: streamable-http`, `remote.url`, при OAuth — `dynamic.tools: true` и блок
  `oauth`), `tools.json` = `[]` (инструменты обнаруживаются динамически), `readme.md` со ссылкой на
  документацию;
- файлы генерирует `task remote-wizard`; перед PR — проверить локально (импорт каталога,
  включение, авторизация OAuth);
- каждый PR проверяет команда Docker; после одобрения запись появляется в течение 24 часов;
- лицензия должна позволять использование; MIT предпочтительна — у нас MIT ✔.

Образец по формату — `servers/notion-remote/server.yaml` в их репозитории. Наш черновик —
`server.yaml` в этой папке (категорию выбрать из предложенных мастером).

## План

1. Форк от имени организации `loomark-co` (решение владельца — или от личного аккаунта).
2. `task remote-wizard` → проверить вход OAuth в Docker Desktop MCP Toolkit → PR.
3. PR пишем мы (агент), владелец только разрешает форк/PR от аккаунта.

Приоритет: средний (бесплатно, быстро, большой охват разработчиков).
