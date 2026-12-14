# Data Model: Веб-сайт автотехцентра «БестКарСервис»

## Entities & Field Constraints

### 1. WorkshopProfile
- `name` (string, required): «БестКарСервис»
- `shortBrand` (string, required): «BCS» (логотип `assets/images/logo-orig.jpg`)
- `phoneDisplay` (string, required): `+7 (931) 338-15-48`
- `phoneHref` (URI, required): `tel:+79313381548`
- `addressFull` (string, required): `Санкт-Петербург, Красное Село, ул. Свободы, 57Т, 198320`
- `addressShort` (string, required): `Красное Село, ул. Свободы, 57Т`
- `landmark` (string, required): `420 м от остановки «Улица Свободы»`
- `coords` (string, required): `59.731551, 30.060973`
- `hours` (string, required): `Ежедневно, 10:00–20:00`
- `rating` (decimal, required): `4,9`
- `ratingsCount` (integer, required): `28`
- `reviewsCount` (integer, required): `24`
- `staffPositivePct` (string, required): `100%` (16 отзывов)
- `repairPositivePct` (string, required): `100%` (10 отзывов)
- `yandexOrgUrl` (HTTPS URL, required): `https://yandex.ru/maps/org/bestkarservis/14552169450/`
- `yandexReviewsUrl` (HTTPS URL, required): `https://yandex.ru/maps/org/bestkarservis/14552169450/reviews/`
- `yandexRouteUrl` (HTTPS URL, required): `https://yandex.ru/maps/?rtext=~59.731551,30.060973`

### 2. ServiceDirection (6 вкладок)
- `id` (enum, required): `engine` | `transmission` | `anticor` | `chassis` | `climate` | `tires`
- `tabLabel` (string, required, <= 24 chars, sentence case, no wrapping)
- `works` (array of 2–3 `WorkExplanation` items):
  - `title` (string, required)
  - `whatWeDo` (string, required, plain master language, no em-dash)
  - `whyNeeded` (string, required, plain master language, no em-dash)
- `photoPath` (local relative path under `assets/images/`, required)
- `photoAlt` (string, required, Russian descriptive text)

### 3. PriceRow (13 позиций с Яндекс Карт)
- `serviceName` (string, required, verbatim/typo-fixed from Yandex Maps)
- `scope` (string, optional, краткое пояснение состава работ)
- `priceRub` (string, required, formatted with non-breaking space + `₽`, tabular-nums)
- `unit` (string, required: `1 шт.`, `1 м²`, или `за комплект`)

### 4. WorkshopPhoto (Галерея / Оснащение)
- `src` (local relative path, required)
- `width` / `height` (integer, required, actual aspect dimensions)
- `alt` (string, required, descriptive Russian alt)
- `lightboxCaption` (string, required, short factual caption for `<dialog>` viewer only; no cluttered captions under gallery thumbnails)
- `plateChecked` (boolean, must be `true` — zero readable license plates)

### 5. VerifiedReview (8 очищенных реальных отзывов)
- `authorDisplay` (string, required, depersonalized: first name or `Имя Ф.` only, no full surname)
- `dateIso` (YYYY-MM-DD, required)
- `dateDisplay` (Russian date string, required)
- `score` (constant `5,0`)
- `quote` (string, required, verbatim excerpt from Yandex Maps, zero competitor names, zero emojis, zero unproven superlatives)
- `ownerReply` (string, optional)

### 6. LegalRequisitePlaceholder
- `operatorName`: `[Указать ИП / ООО]`
- `inn`: `[Указать ИНН]`
- `ogrn`: `[Указать ОГРН / ОГРНИП]`
- `legalAddress`: `[Указать юридический адрес]`
- `email`: `[Указать e-mail для обращений по ПДн]`
- `siteUrl`: `[Указать адрес сайта]`
