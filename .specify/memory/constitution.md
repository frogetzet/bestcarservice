<!--
Sync Impact Report
- Version change: template -> 1.0.0 (initial ratification)
- Modified principles: Replaced placeholder principles with 5 concrete principles for БестКарСервис
- Added sections: Russian Legal & Privacy Standards, Design & Verification Quality Gates
- Removed sections: None
- Follow-up TODOs: Fill legal entity requisites ([ИП / ООО], [ИНН], [ОГРН/ОГРНИП], [Юридический адрес], [e-mail], [Адрес сайта]) and confirm ownership of all Yandex Maps photos with the workshop owner before commercial launch.
-->

# БестКарСервис — Конституция проекта

## Core Principles

### I. Factual Truth & Zero Hallucination
Every business detail displayed on the website—organization name («БестКарСервис» / логотип BCS), address (Санкт-Петербург, Красное Село, ул. Свободы, 57Т, 198320), coordinates (59.731551, 30.060973), phone number (+7 (931) 338-15-48), daily schedule (10:00–20:00), rating (4,9, 28 оценок, 24 отзыва), 13 priced items, 38 work types, amenities, and client reviews—MUST come verbatim from verified public data on Yandex Maps (`14552169450`). Invented metrics, fake testimonials, fabricated discounts, unproven superlatives («самый лучший», «№1»), or competitor comparisons are strictly forbidden.

### II. Hallmark Craft & Anti-Slop Floor
All visual design MUST adhere to the Hallmark Floor without exception: every color and font flows through CSS custom properties in `:root`; no `transition: all` or layout-property animations; `overflow-x: clip` on `html` and `body`; `minmax(0, 1fr)` on image-bearing grids; instant `:focus-visible`; `prefers-reduced-motion: reduce` fallback; full content visibility without JavaScript; no eyebrows, tracked-caps micro-labels, middle-dot meta strings, decorative status dots, purple-blue gradients, emoji icons, or nested cards. The visual direction is strict, technical graphite-black with smoked surfaces and a restrained red/ember signal.

### III. Phone-First Booking & Zero Cookies
The website MUST NOT include online booking forms, callback forms, user accounts, cookies, `localStorage`, `sessionStorage`, analytics counters, advertising pixels, third-party CDNs, or embedded Yandex Maps iframes. All fonts (SIL OFL WOFF2), stylesheets, scripts, and images MUST be hosted locally inside the repository. Booking happens strictly via direct clickable `tel:+79313381548` phone calls, accessible from the top of the page on desktop and mobile.

### IV. Russian Legal & Advertising Compliance (152-ФЗ, 168-ФЗ, ГК РФ, ФЗ «О рекламе»)
The website MUST include a standalone Privacy Policy page (`privacy.html`) compliant with Federal Law No. 152-FZ, documenting zero cookies, zero data-collection forms, and zero cross-border transfers, with unmistakable placeholders for owner requisites (`[Указать ИП / ООО]`, `[Указать ИНН]`, `[Указать ОГРН / ОГРНИП]`, `[Указать юридический адрес]`, `[Указать e-mail]`, `[Указать адрес сайта]`). Service prices and descriptions MUST include a non-public-offer notice (ст. 437 ГК РФ). Reviews MUST be depersonalized (first name or `Имя Ф.`, no full surnames, no face avatars — ст. 10.1 152-ФЗ), cite Yandex Maps as the public source with a direct link to all reviews, and exclude competitor mentions and unproven superlatives (ст. 5 ФЗ «О рекламе»). All UI copy MUST be clean Russian without unnecessary anglicisms (168-ФЗ), without AI clichés, and without em/en dashes. Vehicle license plates MUST NOT be exposed in published photographs.

### V. Spec-Driven & Automated Verification
Every feature MUST trace from `spec.md` through `plan.md` and `tasks.md` before implementation. No build ships until Hallmark `sloplint.mjs --render` (hero stage + full page), fresh-context visual reviews, and `playwright-cli` checks on desktop (`1280x800`, `1440x900`) and mobile (`390x844`) pass with 0 console errors, 0 broken images, 0 cookies, 0 external network requests, and working interactive tabs and quick navigation.

## Russian Legal & Privacy Standards

- Primary language of all public content, metadata, accessibility attributes, and legal documents is Russian (`lang="ru"`).
- External destinations (Yandex Maps card, Yandex Maps reviews, Yandex Maps route) MUST use plain external `<a href target="_blank" rel="noopener noreferrer">` links only—never embedded iframes or scripts.
- All local fonts MUST carry permissive commercial licenses (SIL Open Font License 1.1) and reside in `assets/fonts/`.
- Owner legal requisites placeholders MUST be clearly structured in both `privacy.html` and the footer of `index.html`.

## Design & Verification Quality Gates

- Hallmark hero stage audit (`sloplint.mjs --render --stage hero`) and fresh-context hero review MUST complete before building sections below the hero.
- Full-page Hallmark audit (`sloplint.mjs --render`) MUST report 0 `FAIL` findings; any waived `REFLEX` finding MUST have a valid, page-specific justification in the CSS stamp block.
- Playwright CLI MUST verify desktop and mobile viewports, zero horizontal overflow, zero cookies (`cookie-list`), zero `localStorage`/`sessionStorage`, zero console errors, tab switching, copy-coordinates button, `tel:` links, photo lightbox, and `privacy.html` navigation.

## Governance

This Constitution supersedes ad-hoc design or implementation shortcuts across the `bestcarservice` project. Amendments require updating `.specify/memory/constitution.md`, incrementing the semantic version below, and verifying compliance in `plan.md` before building.

**Version**: 1.0.0 | **Ratified**: 2026-12-14 | **Last Amended**: 2026-12-14
