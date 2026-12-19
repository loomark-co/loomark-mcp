# Google Gemini app — Connected Apps Platform

**Можно подать: да, через заявку на превью.** Это путь, по которому сторонние сервисы попадают в
приложение Gemini и в Поиск.

Источники (проверено 19.12.2026):
- https://developers.google.com/connected-apps — платформа в превью, доступ ограничен.
- https://developers.google.com/connected-apps/mcp — удалённый MCP-сервер — рекомендуемый путь;
  «Request access using the interest form»: https://connected.google.com/console/help/?apply ;
  после одобрения в Google Connected Console: данные приложения, аутентификация и адрес,
  тестировщики, отправка на проверку и публикацию.
- https://developers.google.com/connected-apps/gpc/prerequisites — иконка 512×512 JPEG/PNG до 1 МБ;
  публичные URL Terms of Service и Privacy Policy; подтверждение домена JSON-файлом с токеном
  (HTTP 200, без редиректов); один глобальный адрес MCP на приложение; категорию после выбора
  менять нельзя; Connected Apps Terms of Service принимает владелец/администратор аккаунта.
- https://support.google.com/gemini/answer/17209137 — пользователи уже сейчас могут добавить свой
  MCP-сервер вручную (Settings → Connected Apps → Add a custom app), но только 18+, США, личный
  аккаунт Google, английский язык; без DCR — ручной ввод данных клиента. У нас DCR есть.

Поля формы и требования к проверке на странице не перечислены — **проверить** после получения
доступа в консоль.

## Что нужно от владельца

1. Заполнить interest form (аккаунт Google компании; данные компании — как на сайте).
2. После одобрения: принять Connected Apps ToS, выбрать категорию (навсегда).
3. Подтверждение домена: формат JSON-файла с токеном описан в консоли — потребуется роут в
   Saas-Markom по образцу `/.well-known/openai-apps-challenge` (задача для разработки, когда будет
   токен и точный путь).

Готовые материалы: иконка 512×512 — `openai-plugin/assets/logo.png`; тексты — из
`../openai/listing.md` (те же правила: без цен и сравнений); тест-промпты — `../openai/test-cases.md`.

Приоритет: высокий по охвату, но сроки зависят от Google (превью).
