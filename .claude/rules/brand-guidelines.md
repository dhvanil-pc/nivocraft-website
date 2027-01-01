---
paths:
  - 'src/components/**'
  - 'src/app/**'
  - 'src/styles/**'
  - 'src/content/**'
---

Use the semantic variables in `src/styles/tokens.css` and the primitives in `src/components/ui` and `src/components/patterns`. The foundations are the "Operating Day" system: warm canvas, white surfaces, sand, ink, one ember accent (primary buttons and key marks only), a night band for dark sections, and signal green only for success states. Use Figtree for headings and body text (17px or more) and IBM Plex Mono only for times, step numbers, tool names and small labels. Headings are one colour and sit above their content, left-aligned with the logo; never put a title in a side column beside the content, and never center long text. One night band and at most one sand band per page. Shubh Global Trade names and screenshots appear only where the case study is presented, never in a hero except the case study page's own. See docs/design-system.md and read current token values before specifying a change.

Use the shared spacing and type scales, button variants and focus styles. Build one mobile-first layout with CSS Modules, logical properties and fluid sizes. Verify the primary action stays visible and usable at 360, 768 and 1280px. Use concise, specific American English and verified business details.
