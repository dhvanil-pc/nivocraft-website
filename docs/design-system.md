# Design system

## Site design (second edition, December 30, 2026)

Every page except Med Spas uses `src/styles/site.css`, scoped to the `.site` wrapper that `SiteFrame` renders. The first edition of that day (paper background, serif headings, hairline rows, one teal accent) read as too plain and was replaced. Do not bring it back.

**Direction.** Flat fields of strong color, big tight headlines, and drawings built from the folded ribbon of the logo. Each service and industry owns a color, so people recognize it on the home page, in the comparison table and on its own page.

### Color

| Token                    | Value             | Use                                                 |
| ------------------------ | ----------------- | --------------------------------------------------- |
| `--n-ink` / `--n-ink-2`  | #06202A / #0D303C | text, header, footer, home hero                     |
| `--n-mint` / `--n-teal`  | #3BF0D0 / #0A9C8B | AI Automation, the two sides of the ribbon          |
| `--n-blue`               | #2B55F5           | Website Development                                 |
| `--n-sun`                | #FFC93C           | AI Consulting, closing band, button on dark or blue |
| `--n-coral`              | #FF8466           | founder and About, safety section on HVAC           |
| `--n-sky` / `--n-blush`  | #CFE1FF / #FFD8CC | HVAC / Med Spas tiles                               |
| `--n-mist` / `--n-white` | #ECF3F2 / #FFFFFF | quiet bands                                         |

Never set a background by hand. Give the band or tile a tone class (`tone-white`, `-mist`, `-ink`, `-mint`, `-blue`, `-sun`, `-coral`, `-sky`, `-blush`). The tone sets `--fg`, `--fg-soft`, `--line`, `--accent`, `--chip`, `--mark`, the button colors and the ribbon colors (`--art-a`, `--art-b`), and every pair of text and background in it passes WCAG AA. Route colors and drawings are mapped once, in `src/components/site/visuals.ts`.

Rhythm: no two loud bands of the same color on a page, and at least one white or mist band between long passages. Text never sits on a drawing.

### Type

Familjen Grotesk 700 for headings (`--n-display`), Inter for everything else. Headings use sentence case with negative tracking. No small labels above headings, no monospace, no numbered 01/02 rows.

### Drawings

`src/components/site/art.tsx` holds every drawing as server-rendered SVG with no script. All share one path, the ribbon fold: two flat tones, one slant, square cuts. Add a drawing only if it shows what the page is about. No robots, brains, abstract blobs, gradients, glows, glass or fake dashboards.

### Blocks

`blocks.tsx`: `HomeHero`, `PageIntro` (tone, optional aside), `Section` (tone, optional split with a sticky heading), `ServicePanels`, `OfferRows`, `OfferTiles`, `ProblemThread`, `ProblemList`, `Steps`, `FaqList` (adds FAQPage data), `CompareTable`, `FitList`, `TickList`, `WorkflowExample` and `DocumentOutline` (labeled illustrations), `LinkTiles`, `Facts`, `Portrait`, `FounderNote`, `ToolGroups`, `CtaBand`. `WorkCards.tsx` lists case studies with their honest label, and `LumenLog.tsx` shows the demonstration clinic (the Med Spas page keeps its own `LumenPreview`). Change the block between neighboring sections. Element defaults in site.css have specificity 0,1,1, so CSS Modules override headings with `:global(.site) .class`.

### Motion

CSS only. The hero ribbon draws itself once, service panels stack while scrolling on tall screens, and message bubbles and drawings shift a little with the scroll where the browser supports `animation-timeline`. Motion never hides content, and all of it is off under `prefers-reduced-motion`.

### Loading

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
