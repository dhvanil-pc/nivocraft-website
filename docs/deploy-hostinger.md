# Deploy to Hostinger from GitHub

Needs a Hostinger plan with **Node.js Web Apps** (Business or a Cloud plan). Plain shared "Premium"
hosting cannot run Next.js.

## 1. Push the code

Push this repo to GitHub (`main`). `.env` files are git-ignored, so no secrets go up.

## 2. Create the app (hPanel, Websites, Add website, Node.js Apps, Import Git repository)

- Authorize GitHub and pick the repo and the `main` branch.
- Framework: Next.js. Node version: 22 (any 20.9 or newer works).
- Build command: `npm run build`. Start command: `npm start`. Hostinger sets `PORT` itself.

## 3. Environment variables, set BEFORE the first build

`NEXT_PUBLIC_*` values are baked in at build time, so changing them later needs a redeploy.

```
NEXT_PUBLIC_SITE_ENV=production
NEXT_PUBLIC_SITE_URL=https://nivocraft.com      # exact public address, no trailing slash
NEXT_PUBLIC_CONTACT_EMAIL=hello@nivocraft.com
ENABLE_DESIGN_PREVIEWS=false
CONTACT_WEBHOOK_URL=<https webhook that receives contact form messages>
CONTACT_WEBHOOK_SECRET=<optional shared secret>
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<code from Search Console, step 5>
```

## 4. Domain and HTTPS

Connect the domain, turn on the free SSL, and force HTTPS. The site address is `https://nivocraft.com` (no `www`). Redirect `www.nivocraft.com` to it in the
domain settings so Google sees one address.

## 5. Get into Google

1. Open Google Search Console, add the domain, choose "HTML tag" and copy the `content` value into
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, then click Verify.
2. Sitemaps, submit `https://nivocraft.com/sitemap.xml`.
3. URL Inspection, enter the home page URL, then Request indexing.
   Google usually lists a new site within days to a few weeks. A search for the brand name comes first;
   ranking for "AI receptionist for med spas" takes longer and needs links and content over time.

## 6. Check after deploy

- `/robots.txt` says `Allow: /` and lists the sitemap; `/sitemap.xml` lists 12 pages.
- View source on `/`: `<meta name="robots" content="index, follow">` and a canonical with your domain.
- Share the URL in a chat app: the preview image appears.
- Book button opens Cal.com; send a test email to hello@nivocraft.com and one test message through `/contact/`.
