# Customize NOURA Living

Copy this `Source-Code/` folder for each client, leaving out `node_modules`, `dist` and any Git metadata. Keep each client's repository and deployment independent. Paths below are relative to the copied folder.

The content follows the Smart Product Catalog master's schema, so the same JSON fields work in every catalog design.

| Edit | Purpose |
| --- | --- |
| `src/data/business.json` | Name, stable client ID, logo, hours, contacts, demo mode, page title and description, optional delivery or warranty text |
| `src/data/hero.json` | Homepage headline, tagline and hero photo |
| `src/data/theme.json` | Colors |
| `src/data/categories.json`, `brands.json`, `products.json` | Categories, collections (stored as brands) and products |
| `src/data/settings.json` | Default language and currency, LBP rate, page size and feature switches |
| `src/locales/en.json`, `ar.json` | Interface text, such as section titles, buttons and inquiry wording. Keep the same keys in both files |
| `public/images/`, `index.html` | Photos, logo, favicon, fonts and page metadata |

Keep `src/utils/`, `scripts/validate.js`, `src/components/Common.jsx`, `src/components/InquiryPanels.jsx` and `App.jsx` as they are. They are the shared catalog behavior.

## 1. Business details, contact and hours

```json
{
  "id": "noura-living",
  "name": { "en": "NOURA Living", "ar": "نورة ليفينغ" },
  "location": { "en": "Beirut, Lebanon", "ar": "بيروت، لبنان" },
  "address": { "en": "Beirut, Lebanon", "ar": "بيروت، لبنان" },
  "logo": "/images/branding/mark.svg",
  "demo": true,
  "timezone": "Asia/Beirut",
  "hours": [[], [{ "opens": "10:00", "closes": "19:00" }], "… one list per day …"],
  "contact": { "phone": "", "whatsapp": "", "instagram": "", "maps": "", "email": "" },
  "metadata": { "title": { "en": "…", "ar": "…" }, "description": { "en": "…", "ar": "…" } },
  "delivery": null,
  "warranty": null
}
```

- **Client ID:** use a unique, stable lowercase ID. It names the browser storage (`safhatech:<id>:catalog:v1`), so changing it clears visitors' saved favorites and cart.
- **Wordmark:** the header shows the first word of `name` large and the rest small, for example "NOURA" over "Living".
- **Hours:** days run from Sunday (index 0) to Saturday (index 6). An empty list means closed. Use 24-hour times, and `24:00` for midnight. The open or closed status uses `timezone`.
- **Demo mode:** keep `demo: true` for portfolio copies. Contacts stay hidden and the inquiry only shows a copyable preview.
- **Live store:** set `demo` to `false` and enter verified contacts. WhatsApp and phone are international digits without `+`. Instagram and Maps take HTTPS links to those services.
- **Delivery and warranty:** set these to `{ "en": "…", "ar": "…" }` only when the client confirms the terms.

## 2. Hero, colors, logo, fonts and metadata

`hero.json` holds the headline, the tagline and a wide photo. Use a landscape image of about 2000 × 920 px with calm space on the reading side, because the text sits over the photo behind a forest tint.

`theme.json` needs the master's keys: `primary`, `primaryDark`, `ink`, `muted`, `line`, `surface`, `canvas`, `footer`, `success`, `warning` and `danger`. NOURA also uses three optional keys:

| Key | NOURA value | Used for |
| --- | --- | --- |
| `primary` | `#183D35` forest green | Header, buttons, banner |
| `canvas` | `#F3EFE5` warm ivory | Page background |
| `ink` | `#292B27` charcoal | Text |
| `accent` | `#C66B45` terracotta | Badges, counters, decorative accents |
| `accentDark` | `#A65230` | Terracotta buttons and sale tags (keeps white text readable) |
| `sage` | `#D3D8C7` | Photo backgrounds, highlight and filter chips |

The logo is `public/images/branding/mark.svg`. It is also the favicon (see `index.html`). Fonts load in `index.html` and are named in `src/index.css`: Marcellus and Jost for English, Amiri and Readex Pro for Arabic. Update the title, description and `og:image` in `index.html` when publishing, using the deployed site's full HTTPS image URL for social previews.

## 3. Categories, collections and products

The homepage category tiles reuse product photos. Each tile shows the first piece in that category that is not a best seller, otherwise the category's first piece. The editorial banner shows the next piece that isn't already used. The `icon` field is kept for the shared schema but is not displayed in this design.

```json
{ "id": "lighting", "name": { "en": "Lighting", "ar": "إضاءة" }, "icon": "LayoutGrid" }
```

Collections use the master's `brands.json`. The filter labels them "Collections":

```json
{ "id": "lumen-studio", "name": { "en": "Lumen Studio", "ar": "لومن ستوديو" } }
```

To add a product, first add its photo to `public/images/products/`. Use a square WebP of about 1000 × 1000 px, under 150 KB. Then add the product to `products.json`:

```json
{
  "id": "tripod-floor-lamp",
  "slug": "tripod-floor-lamp",
  "categoryId": "lighting",
  "brandId": "lumen-studio",
  "name": { "en": "Tripod Floor Lamp", "ar": "مصباح أرضي ثلاثي الأرجل" },
  "summary": { "en": "Beech tripod · Linen shade", "ar": "أرجل من الزان · غطاء من الكتان" },
  "description": { "en": "A tall tripod floor lamp…", "ar": "مصباح أرضي طويل…" },
  "price": 199,
  "originalPrice": 279,
  "availability": "in-stock",
  "featured": false,
  "arrivalDate": "2026-12-01",
  "images": ["/images/products/floor-lamp.webp"],
  "specifications": [{ "label": { "en": "Dimensions", "ar": "الأبعاد" }, "value": { "en": "H 152 cm", "ar": "الارتفاع ١٥٢ سم" } }],
  "highlights": [{ "en": "Foot switch", "ar": "مفتاح بالقدم" }],
  "relatedIds": ["forest-velvet-armchair"]
}
```

- **Prices:** USD amounts with up to two decimals. Use `price: null` for "Ask for Price".
- **Offers:** a product appears in Special Offers automatically while `originalPrice` is higher than its price. Remove `originalPrice` to end the offer.
- **Best Sellers:** `featured: true` places a product in Best Sellers (the first four) and first in the default sort.
- **Availability:** one of `in-stock`, `limited`, `pre-order` or `out-of-stock`.
- **Arrival dates:** these order "New Arrivals".
- **Highlights:** short pills on the details page. The `icon` is optional, and without it a sparkle icon is shown.
- **Removing a product:** also remove its ID from other products' `relatedIds`.

## 4. Variants (colors and sizes)

Add `options` and `variants` when a buyer must choose a configuration. Each variant is one complete combination with its own full price and availability. Put the preferred available combination first.

```json
"options": [{ "id": "color", "label": { "en": "Upholstery", "ar": "لون التنجيد" }, "values": [
  { "id": "forest", "label": { "en": "Forest Green", "ar": "أخضر الغابة" }, "swatch": "#2F4A3A" },
  { "id": "terracotta", "label": { "en": "Terracotta", "ar": "تيراكوتا" }, "swatch": "#B8643F" }
] }],
"variants": [
  { "id": "forest", "options": { "color": "forest" }, "price": 299, "availability": "in-stock", "image": "/images/products/velvet-armchair.webp" },
  { "id": "terracotta", "options": { "color": "terracotta" }, "price": 299, "availability": "limited" }
]
```

Set a variant's `image` only when the photo shows that exact color or size. When a variant has no matching photo, the page marks the shown photo as a reference. Keep variant IDs stable, because saved carts refer to them. Product cards with variants show "Select a configuration" and open the details page.

## 5. Currency and features

```json
{ "exchangeRate": 90000, "defaultCurrency": "USD", "defaultLanguage": "en", "pageSize": 9,
  "features": { "favorites": true, "offers": true, "inquiry": true } }
```

The exchange rate is the client's LBP per USD. Turn a feature off with `false` to hide favorites, the offers section or the inquiry cart and buttons.

## 6. Photos

Use photos the client owns or is licensed to use, and keep each one matched to the piece it illustrates. The demo's Unsplash photos and their credits are listed in `README.md`. Replace them for a real store.

## 7. Validate and preview

Run `npm ci`, `npm run validate`, `npm test`, `npm run lint` and `npm run build`. The validator checks IDs, references, prices, dates, image paths, translations, hours, contacts and variant combinations. Then run `npm run preview` and check:

- the homepage, collection and a product page in English and Arabic
- USD and LBP prices
- variants and the inquiry preview
- a phone-width layout
