# Chotoo Hardware Website Demo

A one-page hardware store website concept by RS Technology Group for Chotoo & Sons General Hardware in San Juan, Trinidad and Tobago. Visitors search the catalogue, open product details and ask about any item on WhatsApp. There is no cart, checkout or payment: online ordering is a decision for the owner.

## Run locally

Requires Bun and Node.js 20.9 or newer.

```sh
bun install
bun run dev
```

Open http://localhost:3000.

## Checks

```sh
bun run lint
bun run typecheck
bun run build
```

The App Router lives in `src/app`. Reusable UI is in `src/components`; replaceable content is in `src/data`:

- `products.ts`: catalogue items. Set `size` only when known and `price` only when the owner confirms it; otherwise the site shows "Ask for current price". `keywords` feed the search.
- `categories.ts`: departments and their display order.
- `contact.ts`: address, phone, WhatsApp, directions, Facebook and opening hours.
- `promotions.ts`: specials. An offer appears only when `approved: true` and today (Trinidad time) is between `validFrom` and `validUntil`.
- `seasonal.ts`: the slim Christmas strip at the top. Change the text and dates, or set `enabled: false`.
- `brands.ts`: TCL, Rockhard and Supreme, shown as styled text until real logo files arrive.

The quote list (`src/lib/quote-list.ts`) works like a cart without prices or payments: it is kept in the browser and sent as one WhatsApp message. The block and cement calculator (`src/lib/block-estimate.ts`) is a planning estimate: 16 × 8 in blocks, 5% extra, and laying mortar only, with rule-of-thumb blocks per bag. Ask the owner to confirm or adjust those figures.

The hero shows an illustrated 3D block wall (`src/components/BuildWall.tsx`, pure SVG) that builds itself course by course and is finished with a spirit level; `public/images/workshop.webp` is no longer used. Fonts are Barlow Condensed (headings) and Inter (body) via `next/font`, self-hosted at build time. All motion is CSS and switches off under `prefers-reduced-motion`.

WhatsApp links are built in `src/lib/whatsapp.ts` as `https://wa.me/18687171155?text=…`. They open WhatsApp with the message typed in; nothing is sent until the customer presses send.

## Business details

The business name, slogan, address, phone, WhatsApp and Facebook page in `src/data/contact.ts` come from the public Facebook page of Chotoo & Sons General Hardware (checked 5 December 2026). The opening hours were supplied for this concept. The colours follow the store's Facebook page and logo: deep green backgrounds with sun-yellow accents (tokens in `src/app/globals.css`), and the house mark in `Wordmark.tsx` follows the logo itself. Replace the mark with the official logo file once supplied.

The featured items (PVC UV marble boards, doors and Kaleidoscope Supreme Latex Emulsion) follow the store's own Facebook posts. Their sizes, styles and prices are to be confirmed with the owner.

## Demo imagery

The category and product images in `public/images` were generated for this concept using OpenAI ImageGen, then cropped and optimised as WebP files. They depict illustrative hardware and a generic workshop, not the store's premises or stock.

- Category image prompt: editorial hardware photography covering power tools, hand tools, building materials, plumbing, electrical supplies, and paint.
- Product image prompt: neutral studio photography of eight unbranded hardware products on a consistent light-grey background.

`product-pvc-marble-board.svg`, `product-door.svg`, `product-cement.svg` and `category-doors.svg` are simple vector illustrations drawn for this concept. Replace them, and the paint pail image used for the Kaleidoscope emulsion, with the store's own product photos once approved.
