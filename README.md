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
- First-party contact modal backed by `src/app/api/contact/route.ts` and Resend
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

## Contact form setup

Copy `.env.example` to `.env.development` for local development and provide a Resend API key.
Production deployments need the same values configured as Cloudflare runtime variables/secrets:

- `RESEND_API_KEY`: Resend API secret
- `RESEND_FROM_EMAIL`: a sender on a verified domain, such as `contact@scholarlyconsulting.co`
- `CONTACT_RECIPIENT_EMAIL`: the inbox that should receive submissions

The production deploy script preserves variables configured in Cloudflare. Verify the sender domain
in Resend before testing real delivery.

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
