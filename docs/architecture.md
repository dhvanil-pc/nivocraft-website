# Architecture

## Principles

Simple, static-first and content-driven. Pages compose sections; sections render typed content; content and config hold every business fact. No CMS, database, auth, Tailwind or UI library in the site, but the content model is plain serialisable data so a headless CMS can replace `src/content/` later without touching components.

## Layers

```text
src/app         routes: compose sections, export metadata, no copy
  ↓
src/components  ui/ (primitives) · layout/ · sections/ · pages/ (one-page parts) · visuals/ (drawn art) · shared/
  ↓
src/content     typed copy per page, service, industry and case study + navigation, footer, CTA
src/config      env.ts, site.ts, business.ts, routes.ts, redirects.ts, og.ts
src/lib         seo/ (metadata, JSON-LD, sitemap) · contact/ (validation, limits, delivery) · utils/
  ↓
src/types       content and SEO types
```

## Pages

Since the December 30, 2026 redesign there are two page shells:

- `SiteFrame` (`src/components/site/`): every page except Med Spas. Scoped design system in `src/styles/site.css`, server-rendered header with CSS-only menus, a small client `MobileMenu`, footer, and shared blocks in `blocks.tsx`. `art.tsx` holds the drawings, `visuals.ts` maps each service and industry to its color and drawing, and `WorkCards.tsx` lists the case studies. Copy lives in `src/content/site/`.
- `PageFrame` (`src/components/layout/`): only `/industries/med-spas/`, which is frozen. It keeps the original header, footer, sections and `PRIMARY_CTA` ("Book a Free Strategy Call"). Do not restyle the components it uses.

| Route                                                                                | Composed in                     | Content                                     |
| ------------------------------------------------------------------------------------ | ------------------------------- | ------------------------------------------- |
| `/`                                                                                  | `src/app/page.tsx`              | `src/content/site/home.ts`                  |
| `/services/`, `/services/ai-automation/`, `/website-development/`, `/ai-consulting/` | a folder each                   | `src/content/site/services.ts`              |
| `/industries/`, `/industries/hvac/`                                                  | a folder each                   | `src/content/site/industries.ts`            |
| `/industries/med-spas/` (frozen)                                                     | `src/app/industries/med-spas`   | `src/content/industries/med-spas.ts`        |
| `/case-studies/`, `/case-studies/[slug]/`                                            | listing and one shared template | `site/case-studies.ts`, `case-studies/*.ts` |
| `/about/`, `/contact/`                                                               | a folder each                   | `site/about.ts`, `contact.ts`               |
| `/privacy/`, `/terms/`, `/cookie-policy/`                                            | `src/app/(legal)`               | `legal.ts`                                  |
| `/api/contact/`                                                                      | `src/app/api/contact/route.ts`  | `src/lib/contact/*`                         |

`src/content/services/index.ts` and `src/content/industries/index.ts` still drive the Med Spas header and footer, the sitemap and Organization `knowsAbout`. Offering ids there are anchors on the service pages; keep them stable.

Individual services are sections of their parent page (`/services/ai-automation/#ai-receptionist`), not pages of their own.

Imports only point downward. `src/hooks` holds client hooks once a real need appears.

## Key decisions

| Decision                                                                 | Why                                                                                                                                                         |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One folder per service and industry page; `[slug]` only for case studies | Each service and industry page has its own section order and message. Case studies share one template, so a new one is content only.                        |
| `status: 'draft' \| 'published'` on content                              | Drafts never get a route, sitemap entry or structured data, so empty pages cannot leak.                                                                     |
| Env-driven indexing (`siteEnv.allowIndexing`)                            | Indexing happens only on a production build with a real URL; previews and local builds are blocked by robots.txt, meta robots and an `X-Robots-Tag` header. |
| Business details from env                                                | Unverified facts stay blank and are omitted instead of being invented.                                                                                      |
| Contact form posts to our own endpoint, which calls a webhook            | The webhook address stays on the server, input is checked twice and success is shown only after confirmed delivery.                                         |
| Trailing slashes                                                         | One address per page; the other form redirects.                                                                                                             |
| CSS tokens + CSS Modules                                                 | Zero runtime cost, one source of truth for the design handoff.                                                                                              |
| TypeScript 6.0 (not 7)                                                   | `eslint-config-next` still needs the TypeScript 6 compiler API.                                                                                             |
| ESLint 10                                                                | ESLint 9 is end-of-life; Next.js supports 10 (some bundled plugins show peer warnings only).                                                                |
| `npm run test` = static checks                                           | Cheap gate for every change; Playwright stays a separate, slower step.                                                                                      |

## Adding content

- **Case study:** add a file in `src/content/case-studies/`, register it in `index.ts`, keep `status: 'draft'` until the client has approved it. Publishing adds the page, the listing card and the sitemap entry.
- **Service offering:** add it to the service's list in `src/content/services/index.ts` and to that page's `offerings`. The menu, catalog and structured data follow.
- **Industry:** add the slug in `src/config/routes.ts`, a content file, its entry in `src/content/industries/index.ts` and a page folder composed from existing sections. The menu, footer, panels and sitemap follow.
