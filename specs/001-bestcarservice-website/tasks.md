# Tasks: Веб-сайт автотехцентра «БестКарСервис»

**Input**: Design documents from `specs/001-bestcarservice-website/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/site-routes.md`, `quickstart.md`

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 Initialize `bestcarservice/` directory structure and SpecKit configuration in `.specify/`
- [X] T002 Download verified Yandex Maps photos and BCS logo locally into `assets/images/`
- [X] T003 [P] Mask visible vehicle license plate in `assets/images/workshop-cars.jpg` and verify visually
- [X] T004 [P] Download local SIL OFL Cyrillic WOFF2 fonts (`Unbounded`, `Onest`) into `assets/fonts/` and generate `styles/fonts.css`
- [X] T005 [P] Create vector favicon in `assets/favicon.svg` and `.gitignore` in `.gitignore`

---

## Phase 2: Foundational (Hallmark Theme Scaffold & Design System)

- [X] T006 Run Hallmark `theme.mjs scaffold kiln` to generate `styles/tokens.css` and `styles/base.css`, then tune palette tokens to strict graphite-black + signal red and bind local Cyrillic `Unbounded` / `Onest` fonts in `styles/tokens.css`
- [X] T007 Configure Hallmark Floor stamp, pre-emit critique, container/grid tokens, button states, and base chrome rules in `styles/site.css`

**Checkpoint**: Token foundation and base styles ready for hero-first build.

---

## Phase 3: User Story 1 - Первое впечатление и мгновенный звонок в цех (Priority: P1) 🎯 MVP

**Goal**: Полноценный первый экран (`Counter` hero + `slab` nav + мобильная быстрая панель) с логотипом BCS, реальным фото цеха, рейтингом `4,9` и прямым звонком `+7 (931) 338-15-48`, проходящий Hallmark Hero Gate.

**Independent Test**: `sloplint.mjs --render --stage hero` + fresh-context hero review на `1280×800`, `1440×900`, `390×844`.

- [X] T008 [US1] Build document shell, slab header with BCS logo (`WorkshopProfile.shortBrand`, `WorkshopProfile.phoneHref` per `data-model.md`), mobile quick-jump bar, and `Counter` hero in `index.html`
- [X] T009 [US1] Style slab navigation, mobile quick-jump bar, and `Counter` hero layout for 1280×800 and 390×844 fold compliance in `styles/site.css`
- [X] T010 [US1] Run Hallmark `sloplint.mjs --render --stage hero` and fresh-context hero review, fixing any findings before building lower sections

**Checkpoint**: Hero approved and verified.

---

## Phase 4: User Story 2 - Выбор направления работ и реальный прайс (Priority: P1)

**Goal**: 6 вкладок услуг с объяснением «Что делаем / Зачем нужно» простым языком мастера + полная таблица 13 реальных цен с Яндекс Карт и оговоркой по ст. 437 ГК РФ.

**Independent Test**: Переключение всех 6 вкладок (мышью, тапом и клавиатурой), чтение без JS, проверка точности всех 13 цен (`PriceRow` из `data-model.md`).

- [X] T011 [US2] Author 6 `ServiceDirection` tab panels (`engine`, `transmission`, `anticor`, `chassis`, `climate`, `tires` per `data-model.md`) with local workshop photos in `index.html`
- [X] T012 [US2] Author full 13-row `PriceRow` table with amenities summary and ст. 437 ГК РФ notice in `index.html`
- [X] T013 [US2] Style service switcher tabs, split work/photo layout, responsive price table, and ст. 437 ГК РФ footer note in `styles/site.css`
- [X] T014 [P] [US2] Implement accessible tablist switching (click + keyboard arrows, progressive enhancement with no-JS fallback) in `js/main.js`

---

## Phase 5: User Story 3 - Оценка реального цеха, антикора и оснащения (Priority: P2)

**Goal**: Секция `Feature Stack` с липкой левой колонкой фактов и скроллируемой правой колонкой реальных фото цеха, пескоструя на кантователе и пары «до/после» антикора с просмотром в `<dialog>`.

**Independent Test**: Проверка загрузки всех `WorkshopPhoto` (`data-model.md`), отсутствие госномеров, работа нативного lightbox (`Escape` и кнопка закрытия).

- [X] T015 [US3] Build `Feature Stack` workshop & anticorrosion section (`#workshop`) and native `<dialog>` lightbox in `index.html`
- [X] T016 [US3] Style sticky left pane (`top: var(--banner-height)`), right capture stack (including before/after arch comparison), and `<dialog>` lightbox in `styles/site.css`
- [X] T017 [P] [US3] Implement accessible lightbox open/close and subtle `.js [data-reveal]` scroll reveal in `js/main.js`

---

## Phase 6: User Story 4 - Юридически чистый раздел отзывов с Яндекс Карт (Priority: P2)

**Goal**: Вкладка-раздел `#reviews` с реальным рейтингом `4,9`, показателями `100%` по персоналу и ремонту, 8 обезличенными отзывами без нарушений 152-ФЗ и ФЗ «О рекламе» и прямой ссылкой на Яндекс Карты.

**Independent Test**: Быстрый переход по пункту «Отзывы» в шапке и на мобильной панели, проверка обезличивания `VerifiedReview.authorDisplay` (`data-model.md`), атрибуции источника и внешней ссылки.

- [X] T018 [US4] Build `#reviews` section with verified rating summary, 8 depersonalized `VerifiedReview` cards (`data-model.md`), legal source attribution, and external Yandex Maps reviews link in `index.html`
- [X] T019 [US4] Style asymmetric review lead + grid layout and mobile typography in `styles/site.css`

---

## Phase 7: User Story 5 - Маршрут, контакты и полное соответствие законам РФ (Priority: P2)

**Goal**: Контакты с копированием координат, `letter close` подвал и отдельная полноценная страница `privacy.html` (152-ФЗ, zero-cookie, ст. 437 ГК РФ, плейсхолдеры реквизитов).

**Independent Test**: Копирование координат, 0 cookies/storage, переход в 1 клик на `privacy.html` и обратно.

- [X] T020 [US5] Build `#contacts` section and `letter close` footer with `LegalRequisitePlaceholder` block (`data-model.md`), ст. 437 ГК РФ notice, and `privacy.html` link in `index.html`
- [X] T021 [P] [US5] Create standalone Russian 152-FZ Privacy Policy page with operator placeholders (`LegalRequisitePlaceholder` per `data-model.md`) in `privacy.html`
- [X] T022 [US5] Style contacts block, letter-close footer, and `privacy.html` two-column legal sheet in `styles/site.css`
- [X] T023 [P] [US5] Implement copy-coordinates control and active mobile quick-jump section highlighting in `js/main.js`

---

## Phase 8: Polish, Verification & GitHub Pages Delivery

- [X] T024 [P] Write `README.md` with project overview and pre-launch checklist for the workshop owner
- [X] T025 Run full Hallmark `sloplint.mjs --render` sweep and fresh-context finish review; resolve all `FAIL` and `REFLEX` items and log build in `.hallmark/log.json`
- [X] T026 Run `playwright-cli` end-to-end verification on `index.html` and `privacy.html` (desktop `1440×900` / `1280×800` and mobile `390×844`: 0 cookies, 0 storage, 0 external requests, 0 console errors, 0 overflow, all interactive flows working)
- [X] T027 Initialize Git repository, push to GitHub under `frogetzet/bestcarservice`, enable GitHub Pages, and verify live beta URL
