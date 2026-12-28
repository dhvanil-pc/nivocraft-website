# Development guide

## Daily workflow

1. `npm run dev` and work in small steps.
2. Before calling a change done: `npm run test`, and `npm run build` for route, config or SEO changes.
3. `npm run test:e2e` when pages or behavior change (first time: `npx playwright install chromium`; to use a Chromium you already have, set `PLAYWRIGHT_CHROMIUM_PATH`).

## Managing content

Copy lives in `src/content/`. Page copy is typed in `src/types/sections.ts`; services, industries and case studies are typed in `src/types/content.ts` and registered in the folder's `index.ts`. Navigation, footer and the shared CTA have their own files. Contact details and social links come from `.env.local` (see `.env.example`). The Cal.com booking link is the `BOOKING_URL` constant in `src/config/business.ts`.

## Creating components

Follow `.claude/rules/coding-standards.md`: reuse first, typed props, Server Components by default, CSS Module per component, folder layout `ComponentName/ComponentName.tsx | .module.css | .types.ts` for complex components. Do not build components before a page needs them.

## Claude Code setup

The main conversation coordinates six project specialists. See `CLAUDE.md` for routing, scope and reporting. Project skills and path-scoped rules live in `.claude/`. Personal overrides belong in `.claude/settings.local.json`.

## Design exploration workflow

Prototype section variants without touching production pages:

```text
src/app/preview/challenges-v1/page.tsx   → /preview/challenges-v1
src/app/preview/challenges-v2/page.tsx   → /preview/challenges-v2
```

- Each preview page imports the real section component and real tokens, passing different props or a `variant`. No copied styles or one-off components.
- `src/app/preview/layout.tsx` returns 404 when `NEXT_PUBLIC_SITE_ENV=production` or `ENABLE_DESIGN_PREVIEWS=false`, and marks previews noindex. robots.txt disallows `/preview/`.
- When a variant is chosen, move its changes into the section and delete the preview pages.

## Deployment (future)

Not configured yet. Expected path: Vercel or Render with Node 22.

- Production: `NEXT_PUBLIC_SITE_ENV=production`, `NEXT_PUBLIC_SITE_URL=https://<final-domain>`, verified business env values.
- Preview deployments: leave `NEXT_PUBLIC_SITE_ENV` unset or `preview` so they stay noindex.
- Request a QA readiness review and a targeted `/seo-audit` before the first production deploy.
