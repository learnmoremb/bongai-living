# Bongai Living — Beds, Headboards & Interiors

Angular 21 storefront for Bongai Living: made-to-order beds, headboards, kids' beds, sofas and media/TV walls.

## Run
```bash
npm install
npm start            # http://localhost:4200
npm run build        # production build → dist/musikiri/browser
```

## Pages
| Route | What it is |
|---|---|
| `/` | Home: hero, feature tiles, 2-up grid, categories, process, CTA |
| `/store?c=beds` | Store with category rail, filter and sort |
| `/product/:slug` | Apple-style "Buy" configurator: size → finish → extras → live price → Add to Bag |
| `/services` | Design studio services, process, swatches, FAQ |
| `/gallery` | Filterable gallery with keyboard lightbox |
| `/contact?topic=…` | Validated quote form (sends via WhatsApp) |
| `/bag` | Bag (saved in localStorage) → check out on WhatsApp |

## Edit content
- **Contact details** (WhatsApp, phone, email, socials): `src/app/core/site.config.ts` — currently placeholders.
- **Products, prices, sizes, fabrics, gallery**: `src/app/core/catalog.ts`
- **Images**: `public/img/*.webp`
- **Design tokens** (colours, type, buttons): `src/styles.css`
