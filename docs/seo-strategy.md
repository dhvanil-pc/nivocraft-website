# SEO strategy

## URL plan

```text
/                                  home (indexed in production only)
/industries/med-spas               first industry page
/industries/hvac                   later
/industries/construction           later
/services/ai-receptionist          later
/services/voice-agents             later
/services/lead-generation          later
/services/workflow-automation      later
/about                             later
/contact                           later
```

All paths come from `ROUTES` in `src/config/routes.ts`. Pages are published only when their content is complete; nothing empty is routed or listed.

## Built-in infrastructure

| Piece                                                                  | Where                                                    |
| ---------------------------------------------------------------------- | -------------------------------------------------------- |
| Root metadata, `metadataBase`, title template `%s \| NivoCraft`        | `src/lib/seo/metadata.ts` → `rootMetadata`               |
| Per-page metadata (title, description, canonical, Open Graph, Twitter) | `createMetadata()` in the same file                      |
| JSON-LD: Organization, WebSite, Service, BreadcrumbList                | `src/lib/seo/json-ld.ts` + `<JsonLd>`                    |
| Sitemap                                                                | `src/app/sitemap.ts` (static routes + published content) |
| Robots                                                                 | `src/app/robots.ts`                                      |
| Favicon                                                                | `src/app/favicon.ico`, `icon.png`, `apple-icon.png`      |
| 404                                                                    | `src/app/not-found.tsx` (noindex)                        |
| Redirects                                                              | `src/config/redirects.ts` → `next.config.ts`             |

Note: the title template applies to child routes. The root page sets its full title itself.

## Indexing control

Indexing is allowed only when `NEXT_PUBLIC_SITE_ENV=production` **and** `NEXT_PUBLIC_SITE_URL` is set. Otherwise robots.txt disallows everything, pages carry `noindex`, and every response gets `X-Robots-Tag: noindex, nofollow`. `/preview/*` always 404s in production and is disallowed in robots.txt.

## Social images

Site-wide default: `src/app/opengraph-image.tsx` (1200x630, generated at build, brand lockup and core promise, no statistics), referenced by `SITE.ogImage` and used by `createMetadata()` when a page passes no `image`. A page with its own preview passes `image` (e.g. `public/images/og/<page-slug>.png`, 1200x630).

## Content rules

Unique title and description per page; one h1 matching search intent; internal links between related industry and service pages; no keyword stuffing, duplicated industry copy, or unverified claims in copy or structured data.
