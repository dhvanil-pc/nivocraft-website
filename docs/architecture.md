# Architecture

## Principles

Simple, static-first and content-driven. Pages compose sections; sections render typed content; content and config hold every business fact. No CMS, database, auth, Tailwind or UI library today, but the content model is plain serialisable data so a headless CMS can replace `src/content/` later without touching components.

## Layers

```text
src/app         routes: compose sections, export metadata, no copy
  ↓
src/components  ui/ (primitives) · layout/ · sections/ · shared/ (business widgets)
  ↓
src/content     typed copy per industry/service + navigation, footer, CTA
src/config      env.ts, site.ts, business.ts, routes.ts, redirects.ts
src/lib         seo/ (metadata, JSON-LD, sitemap) · utils/
  ↓
src/types       content and SEO types
```

Imports only point downward. `src/hooks` holds client hooks once a real need appears.

## Key decisions

| Decision                                                                                                      | Why                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One dynamic route per page type (`/industries/[industry]`, `/services/[service]`) with `generateStaticParams` | New industries and services are content-only additions, statically rendered.                                                                                |
| `status: 'draft' \| 'published'` on content                                                                   | Drafts never get a route, sitemap entry or structured data, so empty pages cannot leak.                                                                     |
| Env-driven indexing (`siteEnv.allowIndexing`)                                                                 | Indexing happens only on a production build with a real URL; previews and local builds are blocked by robots.txt, meta robots and an `X-Robots-Tag` header. |
| Business details from env                                                                                     | Unverified facts stay blank and are omitted instead of being invented.                                                                                      |
| CSS tokens + CSS Modules                                                                                      | Zero runtime cost, one source of truth for the design handoff.                                                                                              |
| TypeScript 6.0 (not 7)                                                                                        | `eslint-config-next` still needs the TypeScript 6 compiler API.                                                                                             |
| ESLint 10                                                                                                     | ESLint 9 is end-of-life; Next.js supports 10 (some bundled plugins show peer warnings only).                                                                |
| `npm run test` = static checks                                                                                | Cheap gate for every change; Playwright stays a separate, slower step.                                                                                      |

## Adding an industry or service

Ask the project manager for an industry or service page using the `nextjs-development` workflow. In short: add the slug in `src/config/routes.ts`, a content file in `src/content/<type>/`, register it in that folder's `index.ts`, compose the page from existing sections, publish when complete.
