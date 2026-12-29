# SEO strategy

## Pages and intent (keyword map, December 30, 2026)

No paid SEO tool was used: there are no search volumes or difficulty scores. Choices come from U.S. search results observed on December 29, 2026, competitor titles and headings, and search intent.

| Page                             | Primary keyword                                   | Secondary / long-tail                                                                       | Intent         |
| -------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------- |
| `/`                              | AI automation and websites for service businesses | NivoCraft, AI automation agency, med spa and HVAC automation                                | Brand, explore |
| `/services/`                     | AI automation, website and AI consulting services | which service, compare services                                                             | Commercial     |
| `/services/ai-automation/`       | AI automation services for small business         | missed-call text back, AI receptionist, appointment automation, CRM and workflow automation | Commercial     |
| `/services/website-development/` | website development for small business            | small business website design, website redesign, landing pages, speed optimization          | Commercial     |
| `/services/ai-consulting/`       | AI consulting for small business                  | AI strategy, AI readiness / opportunity review, AI tool selection, AI roadmap               | Commercial     |
| `/industries/`                   | AI automation and websites for med spas and HVAC  | industries served                                                                           | Explore        |
| `/industries/med-spas/` (frozen) | AI receptionist for med spas                      | med spa automation, med spa websites                                                        | Commercial     |
| `/industries/hvac/`              | AI automation and websites for HVAC companies     | HVAC missed call text back, HVAC website design, estimate follow-up                         | Commercial     |
| `/case-studies/`                 | AI automation and website case studies            | demonstration, own website                                                                  | Proof          |
| `/about/`, `/contact/`           | NivoCraft (brand), book a discovery call          | founder-led studio                                                                          | Navigational   |

Cannibalization rules: "consulting" never appears in the AI Automation title or H1, and "automation services" never in the AI Consulting title or H1. The home page targets the broad brand-plus-category phrase; the services hub targets the comparison. Each page links to the owner of a topic instead of repeating it.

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
