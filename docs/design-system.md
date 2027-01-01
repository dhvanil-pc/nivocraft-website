# Design system

One system for the whole site. Every page, Med Spas included, uses the same tokens, primitives and rhythm.

## Look: Operating Day (January 2027 rebuild)

A technology partner that shows how a service business's day actually runs, and which website or system handles each moment. Chosen after Firecrawl research of six owner-selected references (Jeshureatech, Certificate Hero, BrainStream, FlowBots, n8n Lab, Mangomint); see the work log.

- **Type:** Figtree for headings (650 to 700, tight tracking) and reading text (17 to 18px). IBM Plex Mono 500 only for times, step numbers, tool names and small labels. Chapter numerals are Figtree 300. Headings are one colour; no highlighted words.
- **Colors:** warm canvas `#F7F4EE`, white surfaces, sand `#EFE9DF`; ink `#16182F` with two softer inks. One accent, ember `#C2410C` (text use `#9A3412`), for the primary button and key marks only. Night `#16182F` for one band per page and the footer. Signal green `#1F7A5A` only for success states ("Booked"). No gradients, glows, glass or per-service colours.
- **Layout:** headings always sit above their content; never a title in a side column. Container 76rem, 12 columns from 1024px. One night band and at most one sand band per page. Alternate structures between neighbours. Lists are hairline ledgers, not card grids; cards only for bounded objects (windows, documents, forms).
- **Shapes:** pill buttons (48px), pill mono chips, 10px cards, 6px inputs, 14px dark CTA panel. `--shadow-window` only on product windows and screenshots.
- **Signature:** the time rail (a day at a service business) on Home; numbered chapters for the three services; a night-band Blueprint that draws one workflow, always labelled "Example workflow".
- **Pictures:** real Shubh Global Trade screens only where the case study is presented (the homepage "Case study" block, `/case-studies/*`, or a section labelled "Case study"); never in a hero except the case study page's own. Examples are HTML-built and labelled ("Example website", "Example automation", "Sample, fictional business"). Med spa photos on Med Spas only. On phones, screenshots use a legible crop or a real phone capture, with "View full size".
- **Motion:** one-time reveal gated on `html[data-js]`, so everything shows without JavaScript; nothing loops; reduced motion turns it off. Tabs use arrow keys; disclosures are native `details`.
- **Calls to action:** one filled ember button per region. `DISCOVERY_CTA` everywhere except Med Spas (`PRIMARY_CTA`). Phones keep a compact booking button in the header.

## Files

| Path                                                                       | Holds                                                                                                                                                |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/styles/tokens.css`                                                    | Palette, semantic colours (`--fg`, `--fg-2`, `--fg-3`, `--rule`, `--panel`, `--fg-accent`, `--numeral`), type scale, spacing, radii, shadows, motion |
| `src/styles/base.css`, `typography.css`, `utilities.css`, `animations.css` | Reset, element defaults, helpers, keyframes and the reduced-motion reset                                                                             |
| `src/components/ui/`                                                       | Button, TextLink, Chip, Section (tone `canvas` / `sand` / `night`), Container, SectionHeading, Numeral, Reveal, Icon                                 |
| `src/components/patterns/`                                                 | Window, DevicePair, TimeRail, Blueprint, Ledger, ChatThread, CalendarSlots, Screenshot (with enlarge dialog)                                         |
| `src/components/brand/Wordmark.tsx`                                        | Lowercase "nivocraft" wordmark with the ember step mark                                                                                              |
| `src/components/layout/`, `src/components/sections/`                       | Header, footer, PageFrame; PageIntro, Breadcrumbs, Faq, FinalCta and the Med Spas sections                                                           |

Inside `.on-night` the semantic colours switch automatically; components never use raw hex values.

## Rules of thumb

- CSS Modules per component, global CSS only for foundations. Mobile-first, logical properties, `clamp()` sizes.
- Fonts load through `next/font` in `src/app/layout.tsx`.
- No inline styles except CSS variables, no `!important` outside the reduced-motion reset.
- Check 320 to 1920px for overflow, AA contrast (numerals use `--numeral`, at least 3:1 as large text) and the no-JS state.
