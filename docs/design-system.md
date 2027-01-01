# Design system

One editorial system for the whole site (V3). Every page, Med Spas included, uses the same tokens, sections and rhythm.

## Look: the Working Ledger (V3, January 2027)

A studio that shows its work in ruled documents and real screens. Chosen over two other directions (a day-in-the-life timeline and a founder's notebook) after research on 14 sites; see the work log.

- **Type:** Poppins 600 for headlines (h1 `--font-size-4xl`, 36 to 72px, tracking -0.03em; h2 `--font-size-3xl`, 28 to 48px). Inter for reading text at `--font-size-body` (17 to 19px) and leads at `--font-size-lead`. Nothing informational under 15px. Headings are one colour: ink on paper, white on navy (`Headline` joins segments as plain text). No uppercase eyebrows; a quiet sentence-case label only where it names what something is ("Client project", "Example with sample data", "Sample, fictional business").
- **Colors:** midnight navy and deep teal from the brand on warm paper (`#FBFAF7`). Teal is for actions and links only. Electric mint only on navy. At most one stone (`--color-bg-subtle`) section and one navy content band per page, plus the closing call to action and the footer. No gradients, glows or per-service colours.
- **Layout:** headings always sit above their content; never a title in a side column beside the content. Lists of services, problems, steps and principles are ruled rows (`--color-rule` hairlines), not cards. Cards only for bounded objects: a screenshot, a document sheet, a demo panel, a form. Everything starts on the container's left edge; reading width about 46rem. Each page has one signature: Home follows problem, solution, demonstration, proof, trust, conversion (split hero with a real client site in a browser and phone, problem log, three services each with its own visual, six-step inquiry demo, client project tabs on navy, med spa, why, process, founder, FAQ), Services one comparison, AI Automation the overnight log and grouped offerings, Website Development the customer/owner switch, AI Consulting the sample review document, the case study its problem table and annotated screens.
- **Shapes:** 4px corners on buttons (52px tall), 8 to 12px on screenshots. Screenshots carry the only real shadow (`--shadow-screen`); cards are flat.
- **Pictures:** real Shubh Global Trade screens (sample data) as proof, each used at most once outside the case study. On phones a screenshot is cropped to one legible region inside a fixed box (`Screen`, `Figure`), with "View full size" on the case study. The founder photo is used unmodified. Med spa photos appear on Med Spas only, once each. No drawn illustrations, fake dashboards or stock photos.
- **Interaction:** tabs (arrow keys, `aria-selected`), step buttons (`aria-pressed`) and native `details` disclosures. No autoplay. Every panel is in the HTML, and `@media (scripting: none)` shows all of them without JavaScript. `Reveal` fades sections in once; all motion is off with reduced motion.
- **Calls to action:** one filled button per region. The FAQ has no button of its own (the closing call to action follows), except on Med Spas, which keeps its approved prompt (`showCta`). The closing block offers the booking button and the email address.

## Case study template

`src/app/case-studies/[slug]/page.tsx` renders `CaseStudyArticle` (`src/components/pages/case-studies/`): breadcrumbs, "Client project", title, summary, booking button and "See what we built"; a website/admin switch; the facts at a glance; a short overview; the problem table (each problem linked to the part that solved it); what we built, in three groups with annotated screenshots; how it was done (closed disclosures on phones); services used as plain links; the closing call to action. Phone crops per screenshot live in `src/content/case-studies/layouts.ts`.

## Files

| File             | Holds                                                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `tokens.css`     | Brand palette, semantic colors, type scale, spacing, layout widths, radii, borders, shadows, motion, z-index, button tokens |
| `typography.css` | Element defaults for body, headings, links                                                                                  |
| `utilities.css`  | `.container`, `.section`, `.visually-hidden`, `.skip-link`                                                                  |
| `animations.css` | Shared keyframes and the reduced-motion reset                                                                               |
| `globals.css`    | Entry file: imports the above, base reset, focus ring                                                                       |

## Brand palette

| Token                   | Value   | Semantic use                              |
| ----------------------- | ------- | ----------------------------------------- |
| `--brand-midnight-navy` | #0B1F2A | Text, dark sections                       |
| `--brand-deep-teal`     | #007568 | Primary buttons, lines                    |
| `--color-accent`        | #006F63 | Links, icons, numbers, small markers      |
| `--brand-electric-mint` | #5EEAD4 | Accents and buttons on dark sections only |
| `--brand-pale-mint`     | #E6FCF8 | Soft panels and card tints                |
| `--brand-light-border`  | #DCE5E3 | Borders, dividers                         |

Components use semantic tokens (`--color-text`, `--color-accent`, `--color-border`), never brand tokens or hex values. Electric mint fails contrast on white for text; use it only on navy or as a fill.

## Rules of thumb

- Global CSS for shared foundations; a CSS Module per component for everything else. Combine classes with `cx()`.
- Mobile-first, logical properties, fluid sizes with `clamp()`. One markup for all breakpoints.
- No inline styles (except CSS variables for dynamic values) and no `!important` outside the reduced-motion reset.
- Fonts: load through `next/font` in `src/app/layout.tsx` and assign the generated variable to `--font-sans` / `--font-heading` (`--font-display` points at the heading font).

## Page building blocks

- `PageHero` opens every page except Med Spas, which has its own `Hero`. `Section` sets spacing, tone (`white`, `tint`, `mint`, `navy`), heading and layout (`stack`, or `split`: a ruled heading above full-width content).
- Shared with Med Spas: `BeforeAfter`, `Security` (dark list), `CaseStudies`, `WebsiteFeature`, `HowItWorks`, `About`, `Faq`, `FinalCta`.
- For the other pages: `Problems`, `ServiceLanes`, `ServiceCatalog`, `Offerings`, `Journey` (timeline), `IndustryPanels`, `FeatureList`, `Checklist`, `ToolsGrid`, `CompareTable`, `Emergencies`, `TechStack`, `RelatedPages`, `TextSection`, `DefinitionList`. Parts used by one page live in `components/pages/`.
- Vary the layout between neighboring sections, and use cards only for things people choose between or compare.
- Icons come from the registry in `ui/Icon`. Add a name there before using it in content.

## Buttons

One `Button` component in `src/components/ui/`, driven by `--button-*` tokens. `variant` is `primary` or `outline`, `tone` is `light` or `dark` (mint fill on navy), `size` is `default` or `sm`, and `arrow` adds a trailing arrow. `TextLink` is for links that should not compete with a button. A booking button is always `DISCOVERY_CTA`, except on Med Spas.
