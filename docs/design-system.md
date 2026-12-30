# Design system

## Redesigned site (December 30, 2026)

Every page except Med Spas uses `src/styles/site.css`, scoped to the `.site` wrapper that `SiteFrame` renders. Direction: paper background, near-black ink, one teal accent, a serif display face and hairline rules. No gradients, glass, glows, pill badges or identical card grids.

| Token                                 | Value                                | Use                                |
| ------------------------------------- | ------------------------------------ | ---------------------------------- |
| `--n-paper`                           | #F7F5F0                              | page background                    |
| `--n-paper-2`/`--n-white`             | #EFEBE3 / #FFFFFF                    | alternate bands                    |
| `--n-ink` / `--n-ink-2`               | #0B1F2A / #2A3B43                    | headings / body                    |
| `--n-muted`                           | #4F5D64                              | labels and notes (6.25:1 on paper) |
| `--n-accent`                          | #006B5F                              | links, buttons (5.90:1 on paper)   |
| `--n-dark`                            | #0B1F2A                              | CTA band and footer                |
| `--n-serif` / `--n-sans` / `--n-mono` | Newsreader 500 / Inter / system mono | headings / body / labels           |

Building blocks live in `src/components/site/blocks.tsx`: `PageIntro`, `Section` (plain, alt, white, dark; optional split layout with a sticky heading), `NumberedRows`, `ProblemList`, `Steps`, `FaqList` (adds FAQPage data), `CompareTable`, `FitList`, `WorkflowExample` and `DocumentOutline` (labelled illustrations, not fake dashboards), `LinkIndex`, `Facts`, `FounderNote`, `CtaBand`. Element defaults in site.css have specificity 0,1,1, so CSS modules override headings with `:global(.site) .class`.

`next.config.ts` sets `experimental.cssChunking: 'graph'` so the redesign's CSS and display font never load on the Med Spas page.

## Original system (Med Spas page only)

The values in `src/styles/tokens.css` are the initial NivoCraft defaults. The finalized Claude Design handoff replaces token **values**; component code should not need to change.

## Files

| File             | Holds                                                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `tokens.css`     | Brand palette, semantic colors, type scale, spacing, layout widths, radii, borders, shadows, motion, z-index, button tokens |
| `typography.css` | Element defaults for body, headings, links                                                                                  |
| `utilities.css`  | `.container`, `.section`, `.visually-hidden`, `.skip-link`                                                                  |
| `animations.css` | Shared keyframes and the reduced-motion reset                                                                               |
| `globals.css`    | Entry file: imports the above, base reset, focus ring                                                                       |

## Brand palette

| Token                     | Value   | Semantic use                              |
| ------------------------- | ------- | ----------------------------------------- |
| `--brand-midnight-navy`   | #0B2530 | Text, inverse backgrounds                 |
| `--brand-deep-teal`       | #0F766E | Accent, primary buttons, links, focus     |
| `--brand-electric-mint`   | #5EEAD4 | Highlights on dark backgrounds, selection |
| `--brand-soft-mint-white` | #F5FAF9 | Subtle section backgrounds                |
| `--brand-white`           | #FFFFFF | Base background, surfaces                 |
| `--brand-slate-gray`      | #475569 | Muted text                                |
| `--brand-light-border`    | #DCE8E5 | Borders, dividers                         |

Components use semantic tokens (`--color-text`, `--color-accent`, `--color-border`), never brand tokens or hex values. Electric mint fails contrast on white for text; use it only on navy or as a fill.

## Rules of thumb

- Global CSS for shared foundations; a CSS Module per component for everything else. Combine classes with `cx()`.
- Mobile-first, logical properties, fluid sizes with `clamp()`. One markup for all breakpoints.
- No inline styles (except CSS variables for dynamic values) and no `!important` outside the reduced-motion reset.
- Fonts: load through `next/font` in `src/app/layout.tsx` and assign the generated variable to `--font-sans` / `--font-display`.

## Page building blocks

- `PageHero` opens every page except med spas; `Section` sets spacing, tone and heading; `Headline` colors the accent words.
- Vary the layout between neighboring sections: rows (`Problems`), timeline (`Journey`), split list (`DefinitionList`), open columns (`FeatureList`), cards only for things people choose between.
- `visuals/` holds original drawings: `SitePreview` for sample websites, `Previews` for sample conversations and records. Label invented people, dates and businesses as examples.
- Icons come from the registry in `ui/Icon`. Add a name there before using it in content.

## Buttons

One `Button` component in `src/components/ui/Button/` (built in the UI phase), driven by `--button-*` tokens:

| Variant     | Look                  | Use                                    |
| ----------- | --------------------- | -------------------------------------- |
| `primary`   | Teal fill, white text | Main CTA ("Book a Free Strategy Call") |
| `secondary` | Navy fill, light text | Second action on light backgrounds     |
| `outline`   | Teal border and text  | Low-emphasis action                    |
| `text`      | Teal text, no box     | Inline or tertiary action              |

Props: `variant`, `shape: 'default' | 'pill'`, `size`, `href` (renders a link) or `type` (renders a button), `disabled`. Required states: hover (darker fill or subtle background), `:focus-visible` (`--focus-ring`), active, disabled (`--button-disabled-opacity`, no pointer events). Minimum height `--button-height` (44px).
