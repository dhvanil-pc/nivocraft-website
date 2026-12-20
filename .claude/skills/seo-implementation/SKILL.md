---
name: seo-implementation
description: Build or update a NivoCraft Next.js page with technical and on-page SEO handled from the start: intent, unique metadata, canonicals, semantic headings, internal links, alt text, verified structured data, sitemap and indexing rules. Use with nextjs-development when creating or changing a public page; use seo-audit for a broader review.
---

Use this skill together with `nextjs-development` and the project rules in `.claude/rules/`. It covers implementation decisions only. For a broader review of existing routes, use `seo-audit`.

1. **Establish intent before writing.** Name the page's audience (U.S. service-business owner, med spa operator, and so on), its purpose (win a strategy call, explain a service, answer a question), and the search intent it serves. Check `src/content/` and `src/config/routes.ts` for an existing page that already covers the same intent. If one does, extend it instead of creating a near-duplicate. Use `taste-copywriting` or `website-copywriting` for copy; never invent business facts to make a page look more complete.

2. **Set the metadata through the shared helper.** Every page exports metadata built with `createMetadata` from `src/lib/seo/metadata.ts`, passing `title`, `description`, and a `path` taken from `ROUTES`. Never hard-code a path or canonical URL. Titles must be unique across the site and should name the page's specific subject; the root template in `src/config/site.ts` adds the site name. Descriptions must be unique, written for the reader, and must describe what is on the page. Do not stuff keywords into either field. Pass `image` only when the image is real, exists in `public/`, and has accurate alt text.

3. **Respect the indexing guards.** `rootMetadata` sets `robots` from `siteEnv.allowIndexing`. Drafts, previews and any page not yet approved for launch keep `noIndex: true`. Only published routes belong in `PUBLISHED_STATIC_ROUTES`, `getPublishedIndustries()` and `getPublishedServices()`; `getSitemapEntries()` in `src/lib/seo/sitemap-entries.ts` must never list draft or `noIndex` content. Do not change `robots` or sitemap behavior as part of a page change.

4. **Use semantic HTML and one logical heading order.** Each page has one `h1` that states the page's subject. Sections use `h2`, sub-items use `h3`; do not skip levels to adjust visual size, and use typography classes for size instead. Use `main`, `header`, `nav`, `section` with an accessible name, `footer`, and real `ul`/`ol` lists. Buttons trigger actions and links navigate; do not mix them.

5. **Link internally with intent.** Link to related pages by `ROUTES` path with descriptive anchor text such as "AI receptionist for med spas", not "click here" or "learn more" alone. Every new published page should be reachable from navigation or a related section, and must not link to drafts or missing routes. Keep the primary conversion path ("Book a Free Strategy Call", from `src/content/cta.ts`) visible without duplicating the same link many times in one section.

6. **Write images for meaning.** Use `next/image` with explicit dimensions or `fill` inside a sized container. Alt text describes what the image shows in context; decorative images get `alt=""`. Never use alt text that repeats the page title or keywords. Reserve space so layout does not shift.

7. **Add structured data only from verified, visible information.** Use the builders in `src/lib/seo/json-ld.ts` (`organizationJsonLd`, `websiteJsonLd`, `serviceJsonLd`, `breadcrumbJsonLd`) and render them with `serializeJsonLd`. Every field must match text visible on the page and a verified business fact. Do not add ratings, reviews, prices, addresses, founders or client names unless they are confirmed. If a fact is missing, omit the field rather than guessing.

8. **Keep duplicate content out.** Industry and service pages must differ in purpose and copy, not only in the industry name. Do not repeat a whole section across pages. Check the new page's title, description and H1 against the other published pages.

9. **Design for every viewport and for accessibility.** Check the layout at 360px, 768px and 1280px+ as `nextjs-development` requires. Keep focus visible, controls keyboard reachable, and motion inside reduced-motion rules. Keep images and fonts from causing layout shift, and avoid heavy client components on routes that only need static HTML.

10. **Verify the implemented page.** Run `npm run test` and `npm run build`. Check the rendered page for one `h1`, a unique `<title>`, the canonical link, the meta description, JSON-LD validity, and that the URL is absent from the sitemap while the page is unpublished. Add or update a Playwright spec in `tests/e2e/` when the metadata or behavior changes. For a broader technical or intent review, invoke `seo-audit` and do not duplicate its checklist here.

**Quality check** — Confirm unique title and description, canonical from `ROUTES`, correct indexing state, sitemap consistency, one `h1`, descriptive links and alt text, verified structured data, and no invented claims. Record any check that was not run.

**Return** — Files changed, the intent and metadata chosen, indexing state, commands run with results, and any SEO item left for `seo-audit` or a human decision.
