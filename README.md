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
