# Design system

One system for the whole site. The Med Spas page (`/industries/med-spas/`) is the reference: other pages reuse its tokens, sections and rhythm, and it does not change to suit them.

## Look

- **Colors:** teal, mint and navy with slate text. No color per service or industry. No red anywhere: "before" and negative states use slate or neutral colors. Orange only on small "needs you" tags inside example screens.
- **Type:** Manrope for headings, with part of each heading in the accent color; Inter for text. Section headings open with a small uppercase eyebrow and a short line, and always sit above their content: no title in a side column, on any page, Med Spas included.
- **Readability:** body 17 to 18px with line-height 1.6, lines of 68 characters at most (`--measure`), captions at least 14px at 4.5:1 contrast or better.
- **Rhythm:** a pale mint opening (navy on AI Automation), then white, tint and mint sections broken up by navy ones with a teal glow from the bottom edge. Every page ends on the navy discovery call section or on white before the footer.
- **Shapes:** pill buttons, 16 to 24px corners on cards and pictures. Cards have a 1px border and a visible shadow (`--shadow-sm`, stronger `--shadow-hover` on hover) on white and tinted bands alike. No glow on cards.
- **Motion:** `Reveal` fades sections in once, `enter-*` classes play in the opening, and the tool hub lights up in order. All of it is off with reduced motion, and content is visible without scripts.
- **Pictures:** drawn previews of real outputs (a conversation, a booking, a website, a report), photos, and the project's own screenshots. Invented people, dates and businesses are labeled as examples.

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
| `--color-accent`        | #006F63 | Accent words in headings, links, icons    |
| `--brand-electric-mint` | #5EEAD4 | Accents and buttons on dark sections only |
| `--brand-pale-mint`     | #E6FCF8 | Soft panels and card tints                |
| `--brand-light-border`  | #DCE5E3 | Borders, dividers                         |

Components use semantic tokens (`--color-text`, `--color-accent`, `--color-border`), never brand tokens or hex values. Electric mint fails contrast on white for text; use it only on navy or as a fill.

## Rules of thumb

- Global CSS for shared foundations; a CSS Module per component for everything else. Combine classes with `cx()`.
- Mobile-first, logical properties, fluid sizes with `clamp()`. One markup for all breakpoints.
- No inline styles (except CSS variables for dynamic values) and no `!important` outside the reduced-motion reset.
- Fonts: load through `next/font` in `src/app/layout.tsx` and assign the generated variable to `--font-sans` / `--font-display`.

## Page building blocks

- `PageHero` opens every page except Med Spas, which has its own `Hero`. `Section` sets spacing, tone (`white`, `tint`, `mint`, `navy`), and heading, always stacked above the content. The old `layout` prop is ignored.
- Shared with Med Spas: `BeforeAfter`, `Security` (dark list), `CaseStudies`, `WebsiteFeature`, `HowItWorks`, `About`, `Faq`, `FinalCta`. Changing one changes that page, so extend it with an optional prop instead.
- For the other pages: `Problems`, `ServiceLanes`, `ServiceCatalog`, `Offerings`, `Journey` and `HowItWorks` (open connected timelines), `IndustryPanels`, `Checklist`, `ToolsGrid`, `CompareTable`, `TechStack`, `RelatedPages`, `TextSection`, `DefinitionList`. Parts used by one page live in `components/pages/`.
- Vary the layout between neighboring sections, and use cards only for things people choose between or compare.
- Icons must say something specific. Prefer none over repeated thin icons in pale tiles.
- Client names and screenshots appear only where the case study is presented, never in a hero except on the case study page.
- Icons come from the registry in `ui/Icon`. Add a name there before using it in content.

## Buttons

One `Button` component in `src/components/ui/`, driven by `--button-*` tokens. `variant` is `primary` or `outline`, `tone` is `light` or `dark` (mint fill on navy), `size` is `default` or `sm`, and `arrow` adds a trailing arrow. `TextLink` is for links that should not compete with a button. A booking button is always `DISCOVERY_CTA`, except on Med Spas.
