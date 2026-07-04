# Scholarly Impact Consulting Co. - Frontend

This repository now contains the Next.js App Router version of the Scholarly marketing site. The previous Nuxt/Directus/chatbot implementation has been removed.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- File-based content in `src/content`

## Current Shape

- Multi-page marketing site
- Local typed content instead of Directus
- Temporary copy already in place
- Contact API route scaffold in `src/app/api/contact/route.ts`
- Images can be added later under `public/images`

## Development

```bash
pnpm install
pnpm dev
```

The app runs locally at `http://localhost:3000`.

## Build

```bash
pnpm build
pnpm start
```

## Structure

```text
src/
  app/
  components/
  content/
  lib/
public/
docs/
```

## Notes

- Content is currently file-based and intended to be edited in code.
- Temporary copy has been generated for all major pages.
- Photo/image assets are intentionally deferred and can be added later.
- Code quality is handled with Biome via `pnpm lint` and `pnpm format`.
