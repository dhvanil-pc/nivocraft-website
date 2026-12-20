---
paths:
  - 'src/**'
  - 'tests/**'
  - 'next.config.ts'
  - 'package.json'
---

Use strict TypeScript and Server Components by default. Isolate client behavior in the smallest interactive component. Look for an existing section, UI primitive or helper before adding another. Use PascalCase components, camelCase functions and kebab-case routes/content. Use @/ imports across folders.

Keep app routes thin, typed copy in src/content, URL builders and business configuration in src/config, SEO helpers in src/lib/seo and shared types in src/types. Register industry/service content once and route only published entries. Handle unknown slugs, missing values and integration failures explicitly. Keep secrets server-side. Ask before adding dependencies. Preserve unrelated changes.
