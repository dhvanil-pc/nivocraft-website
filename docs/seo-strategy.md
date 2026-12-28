# SEO strategy

## Pages and intent

| Page                              | Answers                                                     | Main topics                                                                       |
| --------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `/`                               | Who is NivoCraft and what do they do?                       | brand, website development and AI automation agency                               |
| `/services/`                      | Which service do I need?                                    | overview only; sends people to the two pages below                                |
| `/services/ai-automation/`        | What can AI automation do for my business?                  | AI automation services, AI receptionist, chatbots, appointment and CRM automation |
| `/services/website-development/`  | Who can build or fix my website?                            | website development, redesign, landing pages, maintenance, speed, audits          |
| `/industries/med-spas/`           | How do med spas stop losing inquiries?                      | AI receptionist for med spas, med spa automation, med spa websites                |
| `/industries/hvac/`               | How do HVAC companies capture requests while techs are out? | HVAC websites, HVAC lead capture, after-hours answering                           |
| `/case-studies/` and detail pages | What have they built?                                       | demonstrations and own work, clearly labeled                                      |

"HVAC automation" mostly returns building controls, so the HVAC page leads with websites and answering. One page owns each topic: other pages mention it briefly and link to the owner. Individual services are anchors on the parent page to avoid thin pages.

All paths come from `ROUTES` in `src/config/routes.ts` and end with a slash. Drafts are not routed or listed.

## Built-in infrastructure

| Piece                                                                                  | Where                                                    |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Root metadata, `metadataBase`, title template `%s \| NivoCraft`                        | `src/lib/seo/metadata.ts` → `rootMetadata`               |
| Per-page metadata (title, description, canonical, Open Graph, Twitter)                 | `createMetadata()` in the same file                      |
| JSON-LD: Organization, WebSite, Service, Person, FAQPage, BreadcrumbList, CreativeWork | `src/lib/seo/json-ld.ts` + `<JsonLd>`                    |
| Sitemap                                                                                | `src/app/sitemap.ts` (static routes + published content) |
| Robots                                                                                 | `src/app/robots.ts`                                      |
| Favicon                                                                                | `src/app/favicon.ico`, `icon.png`, `apple-icon.png`      |
| 404                                                                                    | `src/app/not-found.tsx` (noindex)                        |
| Redirects                                                                              | `src/config/redirects.ts` → `next.config.ts`             |

Page titles leave out the brand: the template adds it (`createMetadata()` does so for the home page).

## Indexing control

Indexing is allowed only when `NEXT_PUBLIC_SITE_ENV=production` **and** `NEXT_PUBLIC_SITE_URL` is set. Otherwise robots.txt disallows everything, pages carry `noindex`, and every response gets `X-Robots-Tag: noindex, nofollow`. `/preview/*` always 404s in production and is disallowed in robots.txt.

## Social images

`src/config/og.ts` lists the preview cards and `src/app/og/[name]/route.tsx` draws them at build time (1200x630, text only, no statistics). Pass `card` to `createMetadata()`; the default is the agency card.

## Content rules

Unique title and description per page; one h1 matching search intent; internal links between related industry and service pages; no keyword stuffing, duplicated industry copy, or unverified claims in copy or structured data.
