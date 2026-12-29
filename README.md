# NOURA Living — Smart Product Catalog demo

NOURA Living is a fictional furniture and home-decoration store and Safhatech's second Smart Product Catalog design. It uses the Smart Product Catalog master's data structure and shopping logic (the same engine as Tarek Cell) with its own branding, editorial layout and photography. The store, products, prices and stock shown here are demonstration content.

## Run locally

Use Node.js 22 LTS or newer from this folder.

```sh
npm ci
npm run dev
```

Before handover, run `npm run validate`, `npm test` and `npm run lint`. `npm run build` validates the data and builds into `dist/`. Use `npm run preview` to review that build.

## What it includes

- English and Arabic with right-to-left layout, and USD or LBP prices using the configured rate.
- Homepage: full-width hero, photo category tiles, Best Sellers (products marked `featured`), Special Offers (products whose `originalPrice` is higher than the price), an editorial banner, and the full collection.
- Collection: category pills, search, collection (brand) and price filters, availability filters, sorting, grid or list view on phones, and a filter dialog on small screens.
- Product pages: photo gallery, color or size variants with their own price and availability, highlights, quantity, Description and Specifications tabs, sharing, favorites and related pieces.
- Favorites and an inquiry cart saved in the browser. The cart prepares a WhatsApp inquiry. In demo mode it shows a copyable preview and sends nothing.

There is no checkout, payment, delivery promise, customer reviews or newsletter. The store confirms prices and availability when a customer sends an inquiry.

## How it works

- `src/data/` holds all editable content: business details and hours, hero, categories, collections (`brands.json`), products, settings and theme colors. `src/locales/` holds the English and Arabic interface text.
- The JSON files follow the Smart Product Catalog master's schema, so `scripts/validate.js`, `src/utils/` and the tests are the master's. `theme.json` adds three optional colors (`accent`, `accentDark`, `sage`) for this design.
- NOURA's own presentation lives in `src/components/SiteLayout.jsx`, `ProductCard.jsx`, `src/pages/Catalog.jsx`, the layout parts of `src/pages/ProductDetails.jsx`, and `src/index.css`.
- The "Showroom layer" at the end of `src/index.css` adds the hero curtain lift, unveiled category and banner photos, drawn section rules, card lifts, favourite and counter pops, and direction-aware drawers. `src/hooks/useReveal.js` drives the scroll reveals. Visitors who prefer reduced motion get a static page.
- Category tiles and the banner reuse product photos, so they need no extra data. A tile shows the first piece in its category that is not a best seller. The banner shows the next piece not already used.
- Routes: the catalog is at `/` (category and search in the URL, for example `/?category=lighting`), and each product is at `/products/:slug`.
- Browser storage uses the key `safhatech:noura-living:catalog:v1`. Only language, currency, favorites and cart IDs are saved.

## Stack

React, React DOM and React Router, built with Vite. Tailwind CSS supplies base styles, and Lucide React supplies icons. Fonts load from Google Fonts: Marcellus (display), Jost (text), Amiri (Arabic headings) and Readex Pro (Arabic text).

## Deploy

When you're approved to deploy, use this folder as the project root: install with `npm ci`, build with `npm run build`, and publish `dist/`. The included `vercel.json` rewrites product URLs to the app. On other static hosts, add the same fallback. No environment variables are needed.

## Photography

The photos are from Unsplash under the [Unsplash License](https://unsplash.com/license). They were cropped and converted to WebP. They illustrate the fictional pieces and are not photos of real NOURA products. For a real store, replace them with the client's own product photos.

| File | Photographer | Photo |
| --- | --- | --- |
| `hero/living-room.webp` | Prydumano Design | [unsplash.com/photos/VZ2z8ozzy10](https://unsplash.com/photos/VZ2z8ozzy10) |
| `products/velvet-armchair.webp` | Alin Gavriliuc | [unsplash.com/photos/w8g7gi7KEvw](https://unsplash.com/photos/w8g7gi7KEvw) |
| `products/linen-sofa.webp` | Aleksandra Dementeva | [unsplash.com/photos/pYqXT6hoRbQ](https://unsplash.com/photos/pYqXT6hoRbQ) |
| `products/boucle-chair.webp` | Kevin Shek | [unsplash.com/photos/kcxZ-YUZ8VE](https://unsplash.com/photos/kcxZ-YUZ8VE) |
| `products/corner-sofa.webp` | Costa Live | [unsplash.com/photos/YEH_y2VZiis](https://unsplash.com/photos/YEH_y2VZiis) |
| `products/coffee-table.webp` | Irena Oze | [unsplash.com/photos/XA8q0WPQVk0](https://unsplash.com/photos/XA8q0WPQVk0) |
| `products/woven-rug.webp` | Olga Serjantu | [unsplash.com/photos/gESL0NSVA8A](https://unsplash.com/photos/gESL0NSVA8A) |
| `products/rattan-armchair.webp` | Jason Leung | [unsplash.com/photos/eR55pFaUTBY](https://unsplash.com/photos/eR55pFaUTBY) |
| `products/dining-chair.webp` | Trí Đỗ | [unsplash.com/photos/Y1cAmvyBF64](https://unsplash.com/photos/Y1cAmvyBF64) |
| `products/dining-table.webp` | Costa Live | [unsplash.com/photos/FnFUSu_hc98](https://unsplash.com/photos/FnFUSu_hc98) |
| `products/pedestal-table.webp` | syahmi syahir | [unsplash.com/photos/wCe0TztIyhc](https://unsplash.com/photos/wCe0TztIyhc) |
| `products/sideboard.webp` | dada design | [unsplash.com/photos/76g-UdCbEVU](https://unsplash.com/photos/76g-UdCbEVU) |
| `products/floor-lamp.webp` | Cole Patrick | [unsplash.com/photos/Gp3Z2Gx-GCM](https://unsplash.com/photos/Gp3Z2Gx-GCM) |
| `products/rattan-pendant.webp` | Content Pixie | [unsplash.com/photos/6CFCrt-7tHw](https://unsplash.com/photos/6CFCrt-7tHw) |
| `products/table-lamp.webp` | mk. s | [unsplash.com/photos/Ftrwmi5Li8c](https://unsplash.com/photos/Ftrwmi5Li8c) |
| `products/bud-vase.webp` | Hudai Gayiran | [unsplash.com/photos/1w8d1LX8XRc](https://unsplash.com/photos/1w8d1LX8XRc) |
| `products/vase-trio.webp` | Yana Hurska | [unsplash.com/photos/zeGT9j4ltRA](https://unsplash.com/photos/zeGT9j4ltRA) |
| `products/vessel-set.webp` | OMK | [unsplash.com/photos/Uo2W75MB8uU](https://unsplash.com/photos/Uo2W75MB8uU) |
| `products/oak-mirror.webp` | Spacejoy | [unsplash.com/photos/g3KbcDWrBUM](https://unsplash.com/photos/g3KbcDWrBUM) |
| `products/linen-throw.webp` | Svitlana | [unsplash.com/photos/ASB-wPXJFGE](https://unsplash.com/photos/ASB-wPXJFGE) |

The approved design reference is in `../Design-References/` and is not part of the app.
