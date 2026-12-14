# Implementation Plan: Веб-сайт автотехцентра «БестКарСервис»

**Branch**: `001-bestcarservice-website` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-bestcarservice-website/spec.md`

## Summary

Создать быстрый, самодостаточный статический сайт-витрину автотехцентра «БестКарСервис» (Красное Село, ул. Свободы, 57Т) в строгом техничном графитово-чёрном стиле с точечным красным акцентом на базе Hallmark-темы **Kiln** (`dealt 1/3`, адаптированной по прямому запросу пользователя на графит + сигнальный красный и кириллические SIL OFL-шрифты `Unbounded` и `Onest`) и формы **Feature Stack / Counter** (`draw 6139e9`). Сайт полностью свободен от форм сбора данных, файлов cookie, сторонних шрифтов и встроенных iframe-виджетов, соответствует 152-ФЗ, 168-ФЗ, ст. 437 ГК РФ и ФЗ «О рекламе», верифицируется через Hallmark `sloplint --render` и `playwright-cli` и публикуется на GitHub Pages.

## Technical Context

**Language/Version**: HTML5, CSS3 (OKLCH tokens, CSS Grid/Flexbox, native `<dialog>`), vanilla ES2022 JavaScript (`defer`)  
**Primary Dependencies**: Нет внешних runtime-зависимостей (0 CDN, 0 Google Fonts, 0 аналитики, 0 библиотек); локальные шрифты `Unbounded` и `Onest` (SIL OFL 1.1, WOFF2)  
**Storage**: Нет (`0` cookies, `0` `localStorage`, `0` `sessionStorage`)  
**Testing**: Hallmark `sloplint.mjs --render` (hero stage + full page), fresh-context visual reviews, `playwright-cli` (desktop `1440×900` / `1280×800`, mobile `390×844`)  
**Target Platform**: Современные мобильные и десктопные браузеры, статика на GitHub Pages  
**Project Type**: Static multi-page web application (`index.html`, `privacy.html`)  
**Performance Goals**: Первый экран без прокрутки на `1280×800` и `390×844`; `fetchpriority="high"` на LCP-фото; `loading="lazy"` на остальных фото; 0 внешних сетевых запросов  
**Constraints**: Строго без cookies/хранилищ, без форм сбора ПДн, без встроенных виджетов карт, без открытых госномеров на фото, без ИИ-клише и длинных тире, чистый русский язык интерфейса  
**Scale/Scope**: 2 HTML-страницы (`index.html`, `privacy.html`), 6 вкладок услуг, 13 позиций прайса, 10–12 локальных фото цеха + логотип BCS, 8 обезличенных реальных отзывов

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Factual Truth & Zero Hallucination**: PASS — все данные (адрес, телефон `+7 (931) 338-15-48`, график `10:00–20:00`, рейтинг `4,9`, 13 цен, 38 видов работ, 71 марка, 8 отзывов) взяты напрямую с карточки Яндекс Карт `14552169450`.
- **II. Hallmark Craft & Anti-Slop Floor**: PASS — тема `kiln` (dealt 1/3), draw `6139e9` (Feature Stack / Counter / slab nav / letter close; без Steps и Band), строгий OKLCH token-block, hero-first сборка и проверка `sloplint --render`.
- **III. Phone-First Booking & Zero Cookies**: PASS — только `tel:+79313381548`, 0 форм, 0 cookies, 0 iframe-карт, 0 внешних шрифтов/CDN.
- **IV. Russian Legal & Advertising Compliance**: PASS — `privacy.html` по 152-ФЗ с плейсхолдерами реквизитов, оговорка ст. 437 ГК РФ, обезличенные отзывы без фамилий, лиц, конкурентов и недоказанных превосходных степеней, скрытый госномер на фото бокса, чистый русский язык интерфейса.
- **V. Spec-Driven & Automated Verification**: PASS — SpecKit (`constitution.md` → `spec.md` → `plan.md` → `tasks.md`), Hallmark `sloplint --render` + свежие визуальные ревью, `playwright-cli` проверка на ПК и смартфоне.

## Project Structure

### Documentation (this feature)

```text
specs/001-bestcarservice-website/
├── plan.md              # Технический план
├── research.md          # Исследование данных, шрифтов, юридических требований и фото
├── data-model.md        # Сущности данных и ограничения полей
├── quickstart.md        # Сценарии локальной и браузерной проверки
├── checklists/
│   └── requirements.md  # Чеклист качества спецификации
├── contracts/
│   └── site-routes.md   # Маршруты, якоря, интерактивные контракты и правовые инварианты
└── tasks.md             # Задачи реализации по пользовательским историям
```

### Source Code (repository root)

```text
bestcarservice/
├── index.html                 # Главная страница (Hero Counter, Услуги, Цех и антикор, Прайс, Отзывы, Контакты, Подвал)
├── privacy.html               # Отдельная страница Политики конфиденциальности (152-ФЗ)
├── README.md                  # Краткое описание и чеклист для владельца перед публикацией
├── .gitignore                 # Исключения Git
├── assets/
│   ├── favicon.svg            # Векторная иконка вкладки
│   ├── fonts/                 # Локальные WOFF2 (Unbounded 500/600, Onest 400/500, SIL OFL 1.1)
│   └── images/                # Локальные проверенные фото без госномеров + логотип BCS
├── styles/
│   ├── fonts.css              # @font-face для локальных WOFF2
│   ├── tokens.css             # OKLCH-токены темы Kiln (графит + сигнальный красный)
│   ├── base.css               # Базовый слой Hallmark Floor
│   └── site.css               # Композиции секций, адаптив и страница privacy.html
└── js/
    └── main.js                # Вкладки услуг, мобильный быстрый скролл, копирование координат, lightbox, reveal
```

**Structure Decision**: Чистая модульная статика без сборщика обеспечивает 0 внешних запросов, мгновенную работу при локальном открытии и GitHub Pages, а также лёгкую передачу владельцу автосервиса.

## Complexity Tracking

Отклонений от Конституции нет. Все решения (отказ от фреймворков, отказ от сторонних карт и шрифтов, локальные изображения) максимально упрощают эксплуатацию и гарантируют соблюдение 152-ФЗ.
