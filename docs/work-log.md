# Significant website work

Append one dated entry per significant task with scope, owners, decisions, affected areas, verification and open items.

## 2026-12-19 — Claude Code configuration

Replaced project routing with a root coordinator, six specialist definitions, five workflows and three scoped rules. Preserved the previous configuration in an external backup. Validation and runtime limitations are reported in the implementation handoff.

## 2026-12-20 — About NivoCraft redesign

Rebuilt the About section on a dark layout from the approved reference: founder card, quote, 2x2 differentiators, CTAs, reassurance row and integration logos, with a small Reveal entrance component. Reviewed by ui-ux-designer (8.5/10 before fixes), copywriter and qa-reviewer; layout fixes and logo note applied. Verified: tsc, lint, build, e2e 57 passed/3 skipped, browser checks at 360/800/1100/1440. Open: real founder photo (placeholder in use), confirm reporting claim in differentiator 4, docs prettier warnings predate this work.

## 2026-12-20 — About section trust refinement

Reworked About copy around client concerns (plain English, built around the clinic, team stays in charge, support after launch), added "Why choose NivoCraft?" subheading, three non-overlapping trust indicators, optional founder LinkedIn link (NEXT_PUBLIC_FOUNDER_LINKEDIN_URL, https only), ~12% less padding, muted slate text. Reviewed by copywriter (8.5), ui-ux-designer (8.6) and qa-reviewer. Open: real founder photo, founder LinkedIn URL, owner confirmation of founder-led delivery, post-launch alerting, and human-handoff claims.

## 2026-12-20 — How It Works step cards

Replaced the single container with four step cards (numbered pills, icons, arrows on desktop, chevrons on phones, tinted final step), primary booking CTA unchanged. Copy refined: step 2 "Map your current workflow", step 4 "Test, launch and refine". Reviewed by copywriter, ui-ux-designer (8.8) and qa-reviewer. Verified: tsc, lint, build, e2e 57 passed/3 skipped, no overflow at 360-1280.

## How It Works polish (cards, numerals, motion)

- Tinted cards with layered shadow, header-row numerals, centered CTA, staggered reveal, hover elevation, arrow entrance; reduced-motion safe. Four columns now start at 1200px. Files: HowItWorks.tsx and its CSS module only.

## Security section redesign and How It Works polish

- Security: compact two-column dark section, three commitments with icons and dividers; flow diagram, six items and footnote removed; copy reviewed by copywriter; light band ends the section so the following CTA card reads as separate. Updated home e2e heading expectation. How It Works: deep-teal numerals, divider spacing, softer final card and CTA shadow.

## Security refinement and mid CTA banner

- Security: heading "Your clinic. Your control.", refined copy ("where legally required" BAA), larger greener icons, faint teal wash, ~12% less padding, light bottom band removed. Mid CTA: grey strip removed, navy-to-teal gradient, larger icon, shorter description, "No pressure. No commitment." note, button hover/press feedback, tighter gap before How It Works.

## 2026-12-20 — Before & After redesign and founder photo

- Before & After rebuilt as two equal comparison cards (coral-tinted Before, mint After, VS badge, row-aligned via subgrid), stacked on mobile; copy refined (headline "The same day, handled differently"). Agents: ui-ux-designer, copywriter. Files: BeforeAfter.tsx/.module.css, home.ts, types/home.ts.
- About founder photo replaced with the supplied portrait (`public/images/about/founder.webp`); placeholder SVG removed.
- Checks: tsc/eslint pass, build passes, e2e 58 passed + 1 flaky (passed on rerun), 5 skipped.

## 2026-12-20 — Challenges refinement

- Photo block centered against heading + list on desktop (sticky now uses top and bottom insets), mint-tinted section background, slate-blue icon containers, refined list card and rows with a faint non-clickable hover, new "Illustrative example" tag on the missed-inquiry card, card entrance via Reveal, and an `ElapsedCounter` (counts to 10 hr 43 min on scroll-in; final value only for screen readers, reduced motion and no-JS). Copy tightened per copywriter. Agents: ui-ux-designer (spec, review 8.5/10), copywriter.
- Open: owner must supply the unattended reception-desk photo (current image is still the flower-vase counter); update alt/size/`image.focus` in home.ts when it lands.
- Checks: tsc/eslint pass, build passes, e2e 61 passed / 7 skipped / 0 failed.

## 2026-12-20 — Demo section refinement

- Chat preview removed. The Demo section now has a blank 16:9 placeholder (centered play mark, "Demo video coming soon" note) in a 60:40 grid, its top aligned with the first feature. Heading is one line from 1200px. New description, eyebrow "Demo", feature gap 1.25rem to 1.1rem, border/shadow/hover on the frame.
- To add the video, set `demo.video.src` (and `poster`) in home.ts. The `<video>` branch still needs a captions track.
- Agents: ui-ux-designer, copywriter, qa-reviewer.
- Open: owner to confirm the "Book a Live Demo" label (shared label is "Book a Free Strategy Call"), the "in seconds" and "approved price list" claims, and the FAQ line "Watch the demo above" (outside this section, untouched).

## 2026-12-20 — Brand assets, Cal.com booking dialog, legal pages

- Brand: the four logo JPGs were cut to transparent PNGs in `public/brand/` (`nivocraft-logo-horizontal-dark|light`, `nivocraft-icon-round`, `nivocraft-logo-round-wordmark`), registered in `src/config/brand.ts`, with logo heights as tokens. Header and footer use the horizontal logo, the automation hub uses the round icon, and the structured-data logo points at the round icon. Favicon files (`favicon.ico`, `icon.png`, `apple-icon.png`) now live in `src/app`, and the old SVG icon and N mark were deleted.
- Booking: `BOOKING_URL` (https://cal.com/nivocraft/discovery-call) in `src/config/business.ts` feeds the shared CTA, so every booking button uses it. The env variable `NEXT_PUBLIC_BOOKING_URL` was removed. Booking links open Cal.com's own dark pop-up on the same page (their embed script, started by `BookingDialog` on the first click only; the page shows dimmed behind it, with a close icon top right). Without JavaScript, or on a modified click or a failed start, the link opens Cal.com in a new tab.
- Legal: privacy, terms and cookie text drafted from what the site really does (no forms, analytics or own cookies; Cal.com handles booking). Still `noIndex`. Needs a lawyer's review, and the governing-law state is a placeholder in wording.
- Agents: qa-reviewer. Fixes applied: drawer closes before the pop-up opens, token for the logo size, vendor names removed from the policy.

## 2026-12-20 — Challenges cards and page-wide entrance animation

- Challenges: the six rows are now separate cards with a 12px gap (border, radius, soft shadow each) instead of one panel with dividers.
- Animation: one entrance language everywhere (500ms, standard ease, 16px rise, 90ms stagger capped at five steps via `staggerDelay`). Hero content now animates on load with the `enter-rise` / `enter-fade` classes in `animations.css`. Challenges (heading, photo, each card), Solutions (heading, tab list, preview), Security, FAQ, mid CTA, final CTA, Before and After heading and How it works heading and button now use `Reveal`. `Reveal` accepts pass-through props and a ref, and its stagger helper lives in `src/lib/utils/stagger.ts`. Reduced motion shows everything at once.

## 2026-12-20: Hero, Challenges, Solutions pin, About refinements

- Hero: new description and "Watch Demo" (outlined play icon), reassurance row, new photo (`hero-front-desk-consultation.webp`), and a five-step animated booking conversation (`HeroConversation`) that plays once, reserves its space and shows the finished state for reduced motion or no scripts.
- Challenges: compact cards with the mint/teal 250ms hover, note now "Without automation / Still unanswered at 8:30 AM" mirroring the Hero card; description gap 36px; photo top-aligned. The flower photo is still the old one: no image generator was available.
- Solutions: heading, options and preview now live in one sticky frame sized to the window below the navbar; the frame pins only when the content measures as fitting; track height trimmed so the page moves on right after the last solution; shared `--glow-section-bottom` token. Root cause: the heading sat outside the sticky frame with a fixed 112px offset (navbar is 76px) and the track added a full step per solution.
- About: copywriter-led "What you can count on" trust copy; background now matches the other dark sections.
- Owner to confirm: scope-before-build, founder as direct contact after launch, "Nothing to sign first", "24/7" and the reassurance row.

## 2026-12-20 — Site copy audit, FAQs, trust points and platform logos

- Copy: unsupported speed, voice-call and confirmed-integration claims removed from Solutions, Demo and Before and After; the demo button now uses the shared CTA label. Written scope and documented handover sit in About, privacy and human oversight in Security. FAQ rewritten from 6 to 10 questions after web research on buyer concerns.
- Logos: new "Built around the tools you already use" row in How it works. Google Calendar now uses Google's own SVG and Instagram the Simple Icons glyph; both also feed the final CTA hub.
- Agents: copywriter (6.5 before, about 8 expected), ui-ux-designer (8.3 before fixes). The hero was built in a parallel session; its footer spacing was fixed here.
- Owner to confirm: the supported channels, BAA signing, reporting, written proposal, handover guide, founder as post-launch contact. Open: demo video.

## 2026-12-20 — Founder-led About section, smaller hero card

- About: owner-supplied headline, first-person introduction, role and direct email; four reasons reworded to cover before, during, at launch and after; reassurance row removed because the hero already says it; compact portrait on phones. The LinkedIn link stays hidden until `NEXT_PUBLIC_FOUNDER_LINKEDIN_URL` is set.
- Hero: conversation card 336px to 304px wide with slightly smaller text.

## 2026-12-20: Site audit (SEO, copy, visual)

- SEO: home title/description now lead with "AI receptionist for med spas"; site-wide OG/Twitter preview image (`opengraph-image.tsx`) with `summary_large_image`; footer column titles are h3; unused JPGs removed; docs updated. Verified in rendered HTML: one h1, canonical, OG/Twitter tags, robots disallow and noindex in draft.
- Copy: hero/seo/footer fields updated; further recommendations for the other blocks were sent to the session that owns them.
- Not measured: Lighthouse (not installed, and draft noindex would fail its indexability check by design).
- Owner to confirm: hello@nivocraft.com mailbox, BAAs, integrations (Instagram, WhatsApp, CRM), handover and support terms.

## 2026-12-20: Launch readiness

- Home page no longer hard-codes `noindex`; indexing now follows `siteEnv.allowIndexing` (production env + site URL). Home added to `PUBLISHED_STATIC_ROUTES`. Verified on a production build with example env: robots allow, sitemap lists `/`, canonical and og:image present, legal pages and `/preview` stay hidden.
- Hero secondary button is now "See how it works" (the demo video is still a placeholder).
- Added `docs/launch-checklist.md` with the production env values and owner confirmations.

## 2026-12-20: Live SEO audit of nivocraft.com

- Live site was built without `NEXT_PUBLIC_SITE_ENV` / `NEXT_PUBLIC_SITE_URL` (they are read at build time), so robots, sitemap, canonical, Open Graph and JSON-LD all used localhost and noindex. Code was correct; fix is to set both variables on Hostinger and rebuild.
- `next.config.ts`: www redirects to the apex domain (308) on indexable builds, adds `X-Content-Type-Options` and `Referrer-Policy`, and prints a build warning when a production build would be noindex.
- Verified on a local production build with the live values: robots allow, sitemap and canonical use https://nivocraft.com, no localhost left, www redirect works. Not yet deployed.

## 2026-12-21: Hero, footer, SEO and copy pass

- Hero: smaller photo and card, more space under the mobile navbar, eyebrow now content-driven. Navbar logo 4px smaller on mobile. Demo: dividers between the four feature points. Challenges: taller list so the photo stays sticky longer. Section headings are smaller on phones.
- Footer: single-column mobile layout with a divider, centered legal links and copyright, Back to top moved out of the legal list; on desktop the legal links sit in a centered zone clear of the Back to top link.
- SEO: title, description, Open Graph, Twitter text, theme color, `max-image-preview:large`, OG image alt, Service and Person JSON-LD on the home page; headings updated for Solutions, Comparison, About and FAQ; three FAQ entries added.
- Copy: "where supported" wording for channels and integrations; hub labels in sentence case.
- Open: owner to confirm 24/7 wording, channel support, no-show reporting and the LinkedIn URL for Person `sameAs`.

## 2026-12-21: Mobile polish (Solutions, Demo, footer, FAQ, About)

- Solutions on phones: one sideways row of pill tabs (selected pill scrolls into view as it rotates), no "Solves" chips, compact preview card. Mobile section height 1320px to 966px. UI agent score before: 5.5/10.
- Demo: button on its own centered row under video and features; "Free, with no obligation" note removed (the button already says free); smaller caption; lighter feature type and 40px icons on phones. UI agent score before: 6/10 desktop, 7.5/10 mobile.
- Hero buttons slightly smaller (48px). Chat animation timing tried faster, then restored to the original at the owner's request.
- Footer phones: tighter rows (36px links) and spacing. FAQ phones: centered full-width button. Header: no leftover focus box after a mouse click on the logo or nav links.
- Copy (owner's wording): FAQ H2 "Questions from clinic owners"; Before/After H2 "Same clinic. More bookings. Less manual work."; About H2 "Built for your clinic. Backed by a real person." with the owner's founder paragraph. These replace the SEO-brief headings for those sections.
- Follow-up (same day): Demo CTA "See It Working in Your Clinic" with "Free strategy call · No obligation", centered under the video disclaimer (32px), video column 1.55fr; intro paragraph on one line from 1024px; 40px icons with matched optical centers; disclaimer 15px. Solutions phones: description in a tinted panel with the pause button inside; the pill row only scrolls on a new selection (fixes a lost tap right after load). Mid-page CTA button "Find Out What You Can Automate"; FAQ button "Let’s Talk About Your Clinic".

## 2026-12-28: V2 agency site (branch `V2`, not deployed)

- The one-page med spa site became an agency site with two services (AI & Automation, Website Development), two industries (med spas at `/industries/med-spas/`, HVAC), case studies, About, Contact and a new home page. See `docs/architecture.md` for routes and content sources.
- Contact form posts to `/api/contact/` and forwards to `CONTACT_WEBHOOK_URL`. Until that is set it says the message was not sent and offers email. No real enquiry or booking was made in testing.
- Independent design, code and SEO reviews led to: a booking button that follows the scroll on phones, jump links on service pages, a booking page fallback when Cal.com cannot load, menu fixes (Back button, focus), a stricter form and softer wording for speed, privacy and results claims.
- Lighthouse on a local production build: performance 98–100 on phones and 100 on desktop, other categories 100. Live scores are not measured yet.
- Open for the owner: webhook, Shubh Global Trade approval (draft, unpublished), lawyer review of legal pages, BAA and channel support, live check of the Cal.com pop-up.

## 2026-12-30: Full redesign (branch `V2`, not deployed)

- New design system and page shell for every page except Med Spas, rewritten copy, new AI Consulting service page, "Book a Discovery Call" CTA. Med Spas main content unchanged (rendered HTML compared with the December 29 baseline; only React's automatic ids differ). Its header and footer gained the AI Consulting links.
- Performance: per-route CSS (graph chunking), server-rendered header, no scroll-reveal animations on redesigned pages, booking script warmed up on hover/focus/touch with a busy state.
- Not measured: Lighthouse, Core Web Vitals and screenshots (no browser in the cloud run). Playwright tests updated but not run. Report and to-do list are in the redesign report folder.

## 2026-12-30: One design system, set by the Med Spas page (branch `V2`, not deployed)

- Owner's direction: the whole site follows the Med Spas page's design, with few colors. All other pages now use its tokens, shell and sections; the first redesign's paper-and-serif look and the short-lived multi-color version are gone. Pages, copy, addresses, anchors, AI Consulting's four offers and the "Book a Discovery Call" button stayed.
- New shared sections: `Problems`, `ServiceLanes` for three services, `Checklist`, `CompareTable` (stacks on phones), `RelatedPages`, `TextSection`, and the AI Consulting parts.
- Med Spas page: header, main and footer HTML and every style rule it uses are the same as before.
- Not measured: Lighthouse and a real browser view. Playwright's browser tests are updated but only the request-based ones were run.

## 2026-12-31: One client case study and work-first copy (branch `V2`, not deployed)

- Shubh Global Trade published as the only case study, with 8 screenshots: 3 of the live site and 5 of the admin panel taken from a local copy on sample data (no real customers, panel address never shown). Lumen Aesthetics and NivoCraft website set to draft; their URLs redirect (308) to the new study.
- Copy on home, About, Contact, Services overview and the case studies page now leads with what we build and what it does for the business, not with the founder.
- Med Spas page: its case study section no longer shows, because Lumen was its only study. Nothing else on it changed.
- Checks: `npm run test`, `npm run build`, `npm run test:e2e` (161 passed, 35 mobile duplicates skipped). Not measured: Lighthouse on shubhglobaltrade.com, because this environment blocks that host.

## 2027-01-01: V3 editorial redesign (branch `V3`, from V2; not deployed)

- New design system: Instrument Serif headlines with italic emphasis instead of two-tone color accents, Inter for text, warm paper background, 6px buttons, flat navy dark sections without glows, no footer wave.
- No title-left, content-right sections anywhere: `Section layout="split"` now puts a ruled heading above full-width content; FAQ, Security, Tech stack, the pinned Solutions heading, the case study card and the closing call to action follow the same rule.
- Case study template rebuilt as an article: full-width main screenshot, facts at a glance, numbered chapters in a 42rem reading column, and each screenshot (`illustrates` index) placed under the part it shows.
- Med Spas page freeze lifted by the owner for this redesign; its words and "Book a Free Strategy Call" button are unchanged. CLAUDE.md, architecture, SEO strategy, design system and brand rule updated.
- Checks: `npm run test`, `npm run build`, `npm run test:e2e` (161 passed, 35 mobile duplicates skipped); no horizontal overflow and one h1 on 14 pages at 9 widths (320 to 1920px). Lighthouse mobile on home, case study and Med Spas: 97 to 100 performance for both V2 and V3, 100 accessibility, best practices and SEO.
- Not done: TechAvidus could not be studied (host blocked for the shell and web fetch, Firecrawl out of credits).

## 2027-01-01: V3 readability pass

- Owner found the serif headlines hard to read and the centered text out of line with the logo. Headlines now use Poppins (600/700) with the accent in teal (mint on navy); Inter stays for body text. All text starts on the container's left edge.
- Problems shown as cards with a layered shadow and hover lift, on a tinted band; no red. Home cards pair each problem with a labeled "What we do" answer. The case study gained hero buttons, problem cards and a call-to-action band after the solution, following the TechAvidus case study order (Overview, Needs, Solution, Impact, CTA).
- Checks: npm run test passed; e2e 161 passed, 35 skipped; no overflow at 9 widths; Lighthouse mobile on home, case study, Med Spas and About: accessibility 100, performance 97 to 100.

## 2027-01-01: V3 card pass

- Owner found the icon tiles and "Problem 1" labels generic. Cards now share one style (tokens `--card-*`: hairline, layered shadow, hover lift); icons are small teal marks beside titles. Case study problems have short titles and a "Solved by" link to the part of the solution that answers them, following the TechAvidus "Client Needs" pattern (title, then explanation). Applied to home problems, Med Spas challenges and steps, AI Consulting engagements, related pages, and the navy Security and About lists.
- Checks: npm run test passed; e2e 161 passed, 35 skipped; no overflow at 9 widths; Lighthouse mobile home, case study, Med Spas: accessibility 100, performance 99 to 100.

## 2027-01-01: Separate website and automation messaging

- Owner asked that websites and AI automation read as two separate services for the whole business, not one lead-capture story. The copywriter rewrote the home page (hero, problems, services, example workflow, about, FAQ, closing call), the services overview, the AI Automation hero and SEO, the About hero and the default social card. The home hero visual now shows two separate labeled examples (a website, and an automation doing routine work) instead of a site handing off to an automation. Automation copy now covers reminders, CRM updates, data entry, internal workflows and reports; no new claims or metrics.
- Checks: npm run test passed; e2e 161 passed, 35 skipped; no overflow at 9 widths; Lighthouse mobile home, services, about: accessibility 100, performance 99 to 100.

## 2027-01-01: V3 complete redesign and HVAC removal

- Research: 14 of 15 planned sites captured in a browser (Firecrawl out of credits; lumeor.studio unreachable). References: Metalab, Merakite, Boulevard, XRAY, Keragon. Chosen direction "Working Ledger" (over a day-timeline and a founder's notebook): one-colour Poppins 600 headlines at 36 to 72px, Inter 17 to 19px, paper with hairline rules, real Shubh Global Trade screens as the only proof, one navy band per page.
- HVAC removed everywhere: route, content, nav, footer, social card, visuals and drawn scenes, types, examples, tests and docs. `/industries/hvac/` redirects (308) to AI Automation; the single-industry hub `/industries/` redirects to Med Spas. The header links Med Spas directly.
- Every page rebuilt from page-specific components under `src/components/pages/` (Home, Services, AI Automation, Website Development, AI Consulting, case studies, About, Contact, 404). Fourteen unused shared sections deleted. Med Spas keeps its words, order, tabs and "Book a Free Strategy Call"; its layout follows the new system.
- Performance: `data-scroll-behavior="smooth"` on `<html>` (Next 16 no longer animates the scroll to the top on each navigation), 31-day image cache, icons compressed from 180KB to 32KB and 7KB, hero screenshot preloaded.
- Review: two independent design rounds (old 4.5/10; round 1 6.5; round 2 7, with its [must] items fixed afterwards). Phone heights at 390px: home 15,213 to 9,303px, AI Automation 15,818 to 11,784px, case study 12,953 to 10,286px, Med Spas 13,871 to 12,492px.
- Checks: npm run test, npm run build; e2e 195 passed, 35 skipped; no overflow and one h1 on 12 pages at 13 widths (320 to 1920); no broken internal links, images or console errors; Lighthouse mobile 96 to 100 performance and 100 accessibility, best practices and SEO on all 10 main pages.
- Owner to confirm: the first-person founder letter (About) and the two-sentence note (Home), new service-row and consulting wording, and any verified result or client quote for the case study.

## 2027-01-01: Homepage journey redesign

- Owner asked for a homepage built around problem, solution, demonstration, proof, trust and conversion, with the earlier split hero restored and no dashboard under it. New order: hero, business problems, three services, six-step inquiry demo, Shubh Global Trade project, med spas, why NivoCraft, process, founder, FAQ, closing call.
- Hero shows the real Shubh Global Trade site in a browser with the same page on a phone. Phone captures of the live client site were added; the desktop crop leaves out the client's own stats bar so its figures don't read as NivoCraft's. The admin dashboard moved into the project section's Website / Admin panel / Inquiry management tabs with an enlarge view.
- Research: 13 sites from the earlier browser captures (Firecrawl out of credits). Ideas used: browser-and-phone proof (Buildplatform), problems as situations (Luhhu, Keragon), captioned admin screens (TechAvidus, AY), founder close to the top (OptiWork).
- Owner to confirm: the founder section's first-person text, the "Why work with NivoCraft" practices (direct contact with the founder, written scope, accounts in the client's name), and the med spa photo reuse on the homepage.

## 2027-01-01 — Complete website redesign ("Operating Day")

Owner-ordered from-scratch redesign on V3 (old design kept in history at c27cf3e). Firecrawl research of the six owner-chosen references (Jeshureatech, Certificate Hero, BrainStream, FlowBots, n8n Lab, Mangomint), then a new system: warm canvas, ink, one ember accent, Figtree plus IBM Plex Mono, lowercase "nivocraft" wordmark and icons (old brand files kept), direct six-link header, time rail, numbered service chapters, one night Blueprint band per page. Every page rebuilt on shared primitives (`components/ui`, `components/patterns`); new homepage copy; Med Spas keeps its words (word multiset identical) and PRIMARY_CTA. Owner rule: Shubh Global Trade named and shown only where the case study is presented, never in a hero except its own page. Agents: foundation and four page-lane developers, copywriter, two ui-ux review rounds (overall 6.3 → 7.0 → 8.3), two fix rounds. Wording changes: hero "one service or several", case study "The site has to work well on a phone" and "can lose them to a competitor", contact success text "discovery call". Verified: npm run test, build, e2e 211 passed / 33 skipped / 0 failed, no overflow 320–1920 with one h1 on 12 pages, 0 broken links, 0 console errors, Lighthouse mobile 99–100 in all categories, API, contact backend, SEO helpers, redirects, routes and next.config unchanged. Open: owner approval of the founder sentences and the six-step process wording; Med Spas Solutions tab panels other than the selected one stay hidden without JS (as before).
