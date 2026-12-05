# Chotoo Hardware Website Demo

A one-page hardware retail website concept by RS Technology Group for a prospective client in Trinidad and Tobago. Product examples, departments, and featured brands are illustrative. The contact section awaits verified business details.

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

The App Router lives in `src/app`. The demo is designed to keep reusable UI in `src/components` and replaceable catalogue, brand, and contact content in `src/data`.

## Business details

The business name, slogan, address, phone, WhatsApp and website in `src/data/contact.ts` come from the public Facebook page of Chotoo & Sons General Hardware (checked 5 December 2026). Opening hours are not published there, so the site asks visitors to call ahead. The green and yellow palette and the house mark in `Wordmark.tsx` follow the store's logo and signage; replace the mark with the official logo file once supplied.

## Demo imagery and brand marks

The workshop, category, and product images in `public/images` were generated for this concept using OpenAI ImageGen, then cropped and optimised as WebP files. They depict illustrative hardware and a generic workshop.

- Workshop image prompt: an organised workshop photographed in warm natural light, with an unbranded cordless drill, hand tools, and safety goggles.
- Category image prompt: editorial hardware photography covering power tools, hand tools, building materials, plumbing, electrical supplies, and paint.
- Product image prompt: neutral studio photography of eight unbranded hardware products on a consistent light-grey background.

The files in `public/brands` are WebP conversions of the following Wikimedia Commons examples. The marks belong to their respective owners. The showcase presents these marks as examples for the demo.

- [Bosch](https://commons.wikimedia.org/wiki/File:Bosch-Logo.svg)
- [DeWalt](https://commons.wikimedia.org/wiki/File:DeWalt_Logo.svg)
- [Makita](https://commons.wikimedia.org/wiki/File:Makita_Logo.svg)
- [Metabo](https://commons.wikimedia.org/wiki/File:Metabo_logo_(no_tagline).svg)
- [Milwaukee](https://commons.wikimedia.org/wiki/File:Milwaukee_Logo.svg)
- [Stanley](https://commons.wikimedia.org/wiki/File:Stanley_Hand_Tools_logo.svg)
