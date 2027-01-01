# NivoCraft website

NivoCraft is a founder-led U.S.-focused studio (Dhvanil Patel) with three services: **AI Automation**, **Website Development** and **AI Consulting**. Clients can hire any one alone or combine them. The audience is small and medium U.S. service businesses, with one featured industry page for **med spas**. HVAC was removed from the positioning in January 2027 (`/industries/hvac/` and `/industries/` redirect). Verify offers, integrations, booking details and business outcomes before publishing claims.

The main conversion is **Book a Discovery Call** (`DISCOVERY_CTA`, free, 20 minutes, Cal.com). The Med Spas page alone uses **Book a Free Strategy Call** (`PRIMARY_CTA`). Both live in `src/content/cta.ts`. The contact form is the second path.

Honesty rules: label demonstrations and example screens, publish client work only after approval, never invent results, reviews or team members. Lumen Aesthetics is a fictional demonstration clinic. Shubh Global Trade is the only published client project.

Not offered on the site: blog, resources, pricing page, local SEO or Google Business Profile services, other industries, customer portals.

Use `docs/architecture.md` for route and content decisions, `docs/design-system.md` for design context and `docs/seo-strategy.md` for page intent and indexing. The implementation uses Next.js App Router, React, strict TypeScript, CSS Modules, shared CSS tokens and Playwright.
