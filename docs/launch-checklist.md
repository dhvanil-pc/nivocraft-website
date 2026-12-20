# Launch checklist

Step-by-step for Hostinger and Google: `docs/deploy-hostinger.md`.

## Set on the production host (never commit these)

```
NEXT_PUBLIC_SITE_ENV=production
NEXT_PUBLIC_SITE_URL=https://<your-domain>      # no trailing slash
NEXT_PUBLIC_CONTACT_EMAIL=hello@nivocraft.com   # only once the mailbox is monitored
ENABLE_DESIGN_PREVIEWS=false
```

Indexing turns on only when both the first two are set. Until then every page is `noindex` and
`robots.txt` disallows everything. After deploy, check `/robots.txt`, `/sitemap.xml` (home only)
and the page source for `<meta name="robots" content="index, follow">`.

## Owner confirmations before announcing

- hello@nivocraft.com receives and answers mail; the Cal.com discovery-call link books and confirms.
- Copy claims: 24/7 replies, "Nothing to sign first", founder answers directly, Instagram,
  WhatsApp and CRM integrations, privacy/BAA wording in Security and FAQ.
- Legal pages (`src/content/legal.ts`) are drafts: a lawyer reviews them, then set `noIndex: false`,
  add the routes to `PUBLISHED_STATIC_ROUTES` and link them as live.
- Demo video: add `demo.video.src` in `src/content/home.ts`, or accept the "coming soon" box.
- Optional: LinkedIn/Instagram URLs, analytics, a Lighthouse run on the production build.
