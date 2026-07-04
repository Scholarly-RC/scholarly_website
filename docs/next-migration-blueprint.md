# Next.js Migration Blueprint

This repo currently contains the Nuxt frontend. The `next-app/` directory is a starter target for the rewrite to a file-based Next.js SSR app.

## Goals

- Remove Directus as the content source
- Remove chatbot integration entirely
- Keep the site as a content-driven marketing app
- Use typed file-based content
- Use Next.js App Router with server components by default

## Recommended Build Order

1. Move shared copy and image references into `next-app/src/content/*`
2. Rebuild the global layout in `next-app/src/app/layout.tsx`
3. Rebuild each page from local content modules
4. Rebuild the contact form against `app/api/contact/route.ts`
5. Port only the interactive UI that still matters
6. Remove the Nuxt app after parity is confirmed

## Route Mapping

- `/` -> `next-app/src/app/page.tsx`
- `/about` -> `next-app/src/app/about/page.tsx`
- `/services` -> `next-app/src/app/services/page.tsx`
- `/resources` -> `next-app/src/app/resources/page.tsx`
- `/careers` -> `next-app/src/app/careers/page.tsx`
- `/engagements` -> `next-app/src/app/engagements/page.tsx`

## Content Model

- `site.ts`: global nav, footer, contact info, SEO defaults
- `home.ts`: hero, features, testimonials, contact CTA
- `about.ts`: founder, team, FAQ
- `services.ts`: hero, intro, services list
- `resources.ts`: hero, books/resources
- `careers.ts`: hero, perks, openings
- `engagements.ts`: hero, case studies/engagements

## Notes

- The starter uses App Router metadata exports plus `sitemap.ts` and `robots.ts`.
- The contact API route is a safe placeholder and should be wired to email or a form provider before launch.
- The Nuxt app is intentionally left untouched for now.
