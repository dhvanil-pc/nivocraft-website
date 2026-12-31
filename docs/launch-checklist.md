# Launch checklist

Step-by-step for Hostinger and Google: `docs/deploy-hostinger.md`.

## Set on the production host (never commit these)

```
NEXT_PUBLIC_SITE_ENV=production
NEXT_PUBLIC_SITE_URL=https://nivocraft.com      # no trailing slash
NEXT_PUBLIC_CONTACT_EMAIL=hello@nivocraft.com   # only once the mailbox is monitored
ENABLE_DESIGN_PREVIEWS=false
CONTACT_WEBHOOK_URL=https://...                 # receives contact form messages (server only)
CONTACT_WEBHOOK_SECRET=...                      # optional bearer secret for that webhook
```

Indexing turns on only when both the first two are set. Until then every page is `noindex` and
`robots.txt` disallows everything. After deploy, check `/robots.txt`, `/sitemap.xml` (12 pages)
and the page source for `<meta name="robots" content="index, follow">`.

## Contact form

The site sends each message as JSON to `CONTACT_WEBHOOK_URL`: `name`, `business`, `email`, `website`,
`service`, `message`, `source`, `submittedAt`. Any 2xx answer counts as delivered. An n8n workflow with a
Webhook trigger, header authentication and an email step is enough. Until the variable is set, the form
tells visitors that the message was not sent and offers email and booking. After setting it, send one
message yourself and confirm that it arrives.

## Owner confirmations before announcing

- hello@nivocraft.com receives and answers mail; the Cal.com discovery-call link books and confirms.
- Copy claims: 24/7 replies, "Nothing to sign first", founder answers directly, Instagram,
  WhatsApp and CRM integrations, privacy/BAA wording in Security and FAQ.
- Legal pages (`src/content/legal.ts`) are drafts: a lawyer reviews them, then set `noIndex: false`,
  add the routes to `PUBLISHED_STATIC_ROUTES` and link them as live.
- Demo video: add `demo.video.src` in `src/content/industries/med-spas.ts` and
  turn the section back on in `src/app/industries/med-spas/page.tsx`. It is hidden until then.
- Case studies: Shubh Global Trade is the only published study (owner approved, 31 Dec 2026). Lumen
  Aesthetics and the NivoCraft website are drafts and their old URLs redirect to it. Add measured
  results to its `outcomes` only after a Lighthouse run on shubhglobaltrade.com.
- Optional: LinkedIn/Instagram URLs, analytics, a Lighthouse run on the production build.
