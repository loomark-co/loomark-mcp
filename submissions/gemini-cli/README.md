# Gemini CLI — галерея расширений (geminicli.com/extensions)

**Можно подать сами: да, без формы.** Галерея сама обходит публичные репозитории GitHub раз в сутки.

Требования (источник: https://geminicli.com/docs/extensions/releasing/, проверено 19.12.2026):

- публичный репозиторий GitHub;
- тема `gemini-cli-extension` в разделе About репозитория;
- `gemini-extension.json` в самом корне репозитория (или архива релиза);
- расширение появляется, «if it passes validation» (критерии не описаны); если нет через 24–48 ч —
  проверить, проиндексировал ли GitHub файл.

Удалённый сервер: Gemini CLI поддерживает OAuth для удалённых MCP-серверов с автообнаружением и
динамической регистрацией клиента (https://geminicli.com/docs/tools/mcp-server/). Пример OAuth в
документации дан для `url`; для Streamable HTTP поле — `httpUrl`.

Черновик манифеста: `gemini-extension.json` в этой папке. Поля `name`/`version`/`mcpServers` —
сверить с reference расширений перед переносом.

## Что сделать

1. Локально: `gemini extensions install <путь к папке>` (или link), затем в Gemini CLI `/mcp` —
   пройти вход Loomark, вызвать `whoami`. **Проверить**, что вход OAuth проходит с `httpUrl`.
2. Если работает — перенести `gemini-extension.json` в корень `loomark-co/loomark-mcp` отдельным PR
   (корень репозитория — npm-мост; файл ему не мешает).
3. Владелец: добавить тему `gemini-cli-extension` в About репозитория (это и есть «подача»).

Замечание: на странице документации было объявление о замене Gemini CLI на Antigravity CLI для
бесплатного уровня — проверить актуальность перед вложением сил.

Приоритет: средний (дёшево, аудитория — разработчики, не маркетологи).
