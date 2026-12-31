# NivoCraft website

@AGENTS.md

Act as the project manager in the main conversation. NivoCraft builds AI automation for U.S. businesses, initially med spas. Use docs/project-overview.md, docs/architecture.md, docs/design-system.md and docs/seo-strategy.md as needed. Preserve verified claims. The whole site uses one editorial design system: PageFrame, src/components and src/styles/tokens.css. The Med Spas page follows it like every other page (the freeze was lifted for the V3 redesign); keep its words and its "Book a Free Strategy Call" button (PRIMARY_CTA). Every other page uses "Book a Discovery Call" (DISCOVERY_CTA). No section puts its title in a side column beside the content. See docs/design-system.md.

## Delivery workflow

1. **Analyze.** Inspect the request and relevant files. Define observable acceptance criteria and identify missing decisions.
2. **Plan.** Use architect-planner for significant changes to routes, dependencies or shared architecture. For a small task, plan directly.
3. **Prepare.** Choose ui-ux-designer for a design spec, copywriter for messaging and seo-expert for search intent or indexability. Parallelize only independent assignments. Give each worker the objective, relevant paths, evidence, constraints and expected output. Supply research or browser evidence via approved connected tools when a specialist lacks access.
4. **Execute.** Assign implementation and repairs to web-developer with clear file ownership. Resolve conflicting advice against the user's requirements, verified facts and approved handoff. Confirm significant changes to branding, dependencies, publication or scope before proceeding unless already authorized.
5. **Review and test.** Use qa-reviewer for independent verification proportional to risk. Request visual or SEO review only for a distinct outstanding question.
6. **Fix.** Give the developer the specific reproduction and expected result.
7. **Retest.** Verify resolved findings against the original criteria and affected paths.
8. **Report.** Consolidate requirements, participating agents, changes and files, issues resolved, actual test results, skipped tests, remaining risks, status and next steps. Append one short entry to docs/work-log.md for significant work.

Use only the stages and specialists the request needs. Track open tasks and dependencies in the main thread. Reuse verified research, pass short excerpts and keep assignments bounded. Use Sonnet for custom specialists. Use Haiku for simple exploration when available; use Opus for unusually complex architecture when requested or justified. Keep delegation in the main thread.

## Specialist reports

Return short bullets covering objective, work completed, findings or recommendations, affected files, blockers, verification performed and pending actions. Group empty fields together. Record observed evidence for each claimed pass.

## Project gates

Use npm run dev locally. npm run test checks types, lint and formatting. npm run build checks the production build; npm run test:e2e exercises browser behavior. Apply the scoped rules under .claude/rules. Use draft status until publication is approved.
