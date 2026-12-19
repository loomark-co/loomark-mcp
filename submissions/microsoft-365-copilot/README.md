# Microsoft 365 Copilot

Готовит другой агент волны (wc-msft): пакет приложения (манифест 1.30, `agentConnectors` с
`remoteMcpServer`, DynamicClientRegistration) и тексты для Partner Center лежат в Saas-Markom,
папка `integrations/microsoft-copilot/` (ветка `microsoft-copilot-listing`, PR этого агента).

Коротко из общего файла волны: Partner Center — название, описание ≤ 80 символов, до 10 синонимов,
color.png 192×192, outline.png 32×32 (белый на прозрачном), ссылки на документацию, политику и
поддержку, тестовая учётка, ≥ 3 примера запросов с ответами; редирект OAuth
https://teams.microsoft.com/api/platform/v1.0/oAuthRedirect. Для федеративных коннекторов нужны
`search` + `fetch` с readOnlyHint.

Учётку проверяющих можно использовать ту же, что для OpenAI (`../openai/reviewer-account.md`).
