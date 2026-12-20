---
name: website-testing
description: Independently verify website acceptance criteria, user journeys and regression fixes.
---

1. Map each criterion to a route, viewport and observable result. Inspect the affected diff, including security boundaries and maintainability.
2. Run relevant npm checks and Playwright tests. Review desktop, tablet and mobile evidence at 360, 768 and 1280 pixels where applicable. Compare against approved designs.
3. Check navigation, form validation, focus order, console errors, accessibility, SEO output and measured performance as relevant. Keep external submissions disabled during tests.

**Quality check** — Record the exact command or interaction, expected versus actual and severity. Separate failed, blocked and untested checks. Rerun each reproduction after repair.

**Return** — A concise evidence table with file, steps, result and outstanding risk.
