# Mistral Le Chat — каталог коннекторов

**Самостоятельной подачи нет** (публичной формы не нашли). Каталог описан как курируемый.

Источники (19.12.2026):
- https://docs.mistral.ai/le-chat/knowledge-integrations/connectors/mcp-connectors — администратор
  пространства добавляет свой MCP-коннектор: Connectors → + Add Connector → Custom MCP Connector →
  имя и URL; поддерживается «OAuth 2.1 with dynamic client registration». Как попасть в каталог —
  не сказано; есть общая ссылка «Contact us».
- Сторонние гайды (не официальные) пишут, что включение в каталог — через переговоры с Mistral.

## Что сделать

1. Сейчас: пользователи подключают Loomark как Custom MCP Connector по адресу
   https://app.loomark.co/api/mcp — наш OAuth с DCR подходит. **Проверить** вход вживую из Le Chat
   (бесплатный аккаунт владельца — администратор по умолчанию) и, если работает, добавить
   инструкцию на сайт (страница интеграции).
2. Владелец: письмо через форму Contact us на mistral.ai с просьбой о включении в каталог.
   Текст (EN):

   > Hello Mistral team, we run Loomark (loomark.co), a marketing analytics platform. Our remote
   > MCP server https://app.loomark.co/api/mcp supports OAuth 2.1 with dynamic client registration
   > and works as a custom connector in Le Chat. It is read-only and lets users ask about ad spend,
   > ROAS, conversions, website traffic and store profit from their own Loomark workspace. It is
   > listed in the official MCP Registry as co.loomark/mcp. We would like to be included in the Le
   > Chat connectors directory — could you tell us the process? Documentation:
   > https://loomark.co/en/docs/ai-assistants-mcp. Privacy: https://loomark.co/en/legal/privacy.

Приоритет: средний (Европа, близко к нашей аудитории; результат не гарантирован).
