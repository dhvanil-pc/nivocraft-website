# Design system

One editorial system for the whole site (V3). Every page, Med Spas included, uses the same tokens, sections and rhythm.

## Look

- **Type:** Instrument Serif (400) for page and section headlines, with the accent part of a headline set in _italic_ in the same color, never a second color. Inter for everything else, including card and step titles (semibold). Eyebrows are small uppercase labels in meta gray with a dot.
- **Colors:** midnight navy and deep teal from the brand, on a warm paper background (`#FBFAF7`) with a stone tint (`#F3F2ED`). Electric mint only on navy. No color per service or industry, no gradients or glows.
- **Layout:** headings always sit above their content. There are no title-left, content-right sections: `Section layout="split"` now means a hairline rule above a wide heading, then full-width content. Vary what follows: ruled ledgers (home problems), numbered timelines (case study steps), image-led rows, wide screenshots with captions, and cards only for things people choose between.
- **Reading width:** long text stays in a column of about 42 to 44rem (60 to 75 characters). Figures and screenshots can run wider (up to 70rem).
- **Shapes:** 6px corners on buttons, 10 to 12px on pictures and cards, light borders, few shadows.
- **Motion:** `Reveal` fades sections in once, `enter-*` classes play in the opening, arrows nudge on hover. All of it is off with reduced motion, and content is visible without scripts.
- **Pictures:** real screenshots, drawn previews of real outputs, and photos. Invented people, dates and businesses are labeled as examples.

## Case study template

`src/app/case-studies/[slug]/page.tsx` is an article: breadcrumbs, label, serif title and summary in the reading column; the main screenshot at full width; the facts at a glance (client, industry, service, tools); then numbered chapters (overview, problem, what we built, steps, results when measured, services used). A screenshot's `illustrates` index places it under the part of "What we built" it shows; screenshots without it close the story as a gallery.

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
- Fonts: load through `next/font` in `src/app/layout.tsx` and assign the generated variable to `--font-sans` / `--font-serif`. `--font-display` now points at Inter.

## Page building blocks

- `PageHero` opens every page except Med Spas, which has its own `Hero`. `Section` sets spacing, tone (`white`, `tint`, `mint`, `navy`), heading and layout (`stack`, or `split`: a ruled heading above full-width content).
- Shared with Med Spas: `BeforeAfter`, `Security` (dark list), `CaseStudies`, `WebsiteFeature`, `HowItWorks`, `About`, `Faq`, `FinalCta`.
- For the other pages: `Problems`, `ServiceLanes`, `ServiceCatalog`, `Offerings`, `Journey` (timeline), `IndustryPanels`, `FeatureList`, `Checklist`, `ToolsGrid`, `CompareTable`, `Emergencies`, `TechStack`, `RelatedPages`, `TextSection`, `DefinitionList`. Parts used by one page live in `components/pages/`.
- Vary the layout between neighboring sections, and use cards only for things people choose between or compare.
- Icons come from the registry in `ui/Icon`. Add a name there before using it in content.

## Buttons

One `Button` component in `src/components/ui/`, driven by `--button-*` tokens. `variant` is `primary` or `outline`, `tone` is `light` or `dark` (mint fill on navy), `size` is `default` or `sm`, and `arrow` adds a trailing arrow. `TextLink` is for links that should not compete with a button. A booking button is always `DISCOVERY_CTA`, except on Med Spas.
