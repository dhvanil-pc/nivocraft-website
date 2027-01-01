---
paths:
  - 'src/components/**'
  - 'src/app/**'
  - 'src/styles/**'
  - 'src/content/**'
---

Use the approved handoff and the semantic variables in `src/styles/tokens.css`. The current foundations are midnight navy, deep teal, electric mint (on navy only), warm paper, stone tint, slate gray and light borders. Use Poppins 600 for headlines and titles (`--font-heading`) in one colour (ink on paper, white on navy), and Inter for body text at 17px or more. Teal is for actions and links. Headings sit above their content, left-aligned with the logo; never put a title in a side column beside the content, and never center long text. See docs/design-system.md. Preserve the approved identities and components when adapting an industry page. The design-system document describes initial defaults; read current token values before specifying a change.

Use the shared spacing and type scales, button variants and focus styles. Build one mobile-first layout with CSS Modules, logical properties and fluid sizes. Verify the primary action stays visible and usable at 360, 768 and 1280px. Use concise, specific American English and verified business details.
