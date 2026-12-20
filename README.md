# NivoCraft Website

Marketing website for NivoCraft, an AI automation agency for U.S. service businesses (first industry: med spas). Built with Next.js 16 (App Router), React 19, TypeScript strict and plain CSS (global tokens + CSS Modules).

This repository currently holds the **technical foundation only**. The approved Claude Design is implemented in the next phase.

## Requirements

- Node.js 22 LTS (20.9+ works), npm 10+
- Git, VS Code (recommended extensions are suggested on open)

## Run locally (Windows, PowerShell)

```powershell
Expand-Archive .\nivocraft-website.zip -DestinationPath .
cd .\nivocraft-website
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. Then open the folder in VS Code (`code .`) and start Claude Code there (`claude`).

First run of browser tests:

```powershell
npx playwright install chromium
npm run test:e2e
```

## Scripts

| Script                            | What it does                                                    |
| --------------------------------- | --------------------------------------------------------------- |
| `npm run dev`                     | Development server                                              |
| `npm run build` / `npm run start` | Production build / serve it                                     |
| `npm run lint`                    | ESLint (Next.js core-web-vitals + TypeScript + Prettier compat) |
| `npm run typecheck`               | `tsc --noEmit`                                                  |
| `npm run format` / `format:check` | Prettier write / check                                          |
| `npm run test`                    | Fast gate: typecheck + lint + format check                      |
| `npm run test:e2e`                | Playwright on desktop Chromium and a mobile profile             |

## Documentation

- `CLAUDE.md` - project context for Claude Code
- `docs/architecture.md` - structure and decisions
- `docs/design-system.md` - tokens, CSS conventions, buttons
- `docs/seo-strategy.md` - URLs, metadata, structured data, indexing
- `docs/development-guide.md` - workflows, Claude Code agents/skills, previews, testing, deployment
