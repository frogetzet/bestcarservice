# Quickstart Validation Guide: БестКарСервис

## Prerequisites
- Node.js v24+
- `playwright-cli`
- Hallmark scripts (`C:\Users\orexo_6pn8e8k\.gemini\config\skills\hallmark\scripts\sloplint.mjs`)

## Validation Steps

1. **Локальный HTTP-сервер**
   Запустить статический сервер из корня `bestcarservice` (`python -m http.server 8765`).

2. **Hallmark Hero Stage & Full-Page Audit**
   - Hero stage: `node "<hallmark>/scripts/sloplint.mjs" index.html styles/site.css --genre atmospheric --render --stage hero`
   - Full page: `node "<hallmark>/scripts/sloplint.mjs" index.html styles/site.css --genre atmospheric --render`
   - Ожидаемый результат: `0 FAIL`, все `REFLEX` исправлены или обоснованно сняты (waived), визуальное ревью скриншотов в свежем контексте.

3. **Playwright CLI End-to-End Verification (`index.html` и `privacy.html`)**
   - Проверить десктоп (`1440x900`, `1280x800`) и смартфон (`390x844`):
     - `cookie-list` -> 0 cookies
     - `localstorage-list`, `sessionstorage-list` -> пусто
     - `console` -> 0 ошибок
     - `requests` -> 0 внешних запросов (только `127.0.0.1` / `localhost`)
     - Все `<img>` имеют `complete === true && naturalWidth > 0`
     - `document.documentElement.scrollWidth <= window.innerWidth` на всех ширинах
     - Переключение всех 6 вкладок услуг обновляет видимую панель и `aria-selected`
     - Клик по фото в `#workshop` открывает `<dialog>` lightbox и закрывает по кнопке / `Escape`
     - Кнопка копирования координат в `#contacts` меняет подпись подтверждения без всплывающего тоста
     - Переход на `privacy.html` открывает документ 152-ФЗ с плейсхолдерами и ссылкой назад на `index.html`.
