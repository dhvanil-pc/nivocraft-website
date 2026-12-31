# NivoCraft V2: photo brief for image generation

Give this whole document to ChatGPT. It returns one zip of photos, which goes back to Claude
to add to the site. Everything after "Instructions for ChatGPT" is written for the image tool.

## What changes and what stays

| Stays as it is                               | Why                                                     |
| -------------------------------------------- | ------------------------------------------------------- |
| Founder photo (`about/founder.webp`)         | A real photo of a real person. Never generate it.       |
| Screenshots of nivocraft.com in case studies | Real screenshots of real work.                          |
| Conversation, booking and workflow screens   | They show how the product works. A photo cannot.        |
| Social sharing cards (`/og/…`)               | Text cards drawn by the site, with no image to replace. |

Ten slots get new photos: eight replace drawn illustrations and two replace the med spa reception photo where it is reused.
Two more are optional.

## Instructions for ChatGPT

You are creating realistic photographs for the website of NivoCraft, a small U.S. studio that
builds websites and AI automation for local service businesses (med spas, HVAC companies,
plumbers, landscapers). The photos must look like real editorial or commercial photography taken
in the United States. They must not look AI-generated.

### Deliver

1. Generate the images below in order, one image per ID, landscape **1536 × 1024** unless the
   brief says otherwise.
2. Name each file exactly as given, as **PNG**.
3. Put them in one zip named `nivocraft-v2-photos.zip` with this layout:

   ```
   nivocraft-v2-photos/
     manifest.csv
     industries/...png
     examples/...png
     optional/...png   (only if you made the optional ones)
   ```

4. `manifest.csv` has one row per image with these columns, copied from this brief:
   `id,file,width,height,alt,where_used`
5. Before you package, check every image against the rules below and regenerate any that break
   them. If you cannot create a zip, give me each image with its exact file name and I will zip
   them myself.

### Rules for every image

**Look and camera**

- Photographed on a full-frame camera with a 35 mm or 50 mm lens, f/2.8 to f/5.6, natural or
  practical light only. Real exposure, gentle contrast, true-to-life color.
- Natural imperfections: real skin texture and pores, slightly wrinkled work clothes, dust,
  scuffs, uneven grass, everyday clutter in the background, a real sense of place.
- Candid moment, as if the photographer caught people mid-task. People are not looking into the
  camera unless the brief says so.
- People are ordinary adults of varied ages and backgrounds, in normal clothes or plain work
  uniforms. They must not resemble any real or famous person.
- U.S. setting: American suburban houses, U.S. electrical outlets, U.S. cars and vans, U.S.
  residential AC condensers.

**Never include**

- Any text, letters, numbers, logos, brand names, signs, labels, license plates or watermarks.
  Uniforms, vans and storefronts are plain. Screens are switched off, angled away or out of focus.
- Robots, holograms, glowing lines, floating chat bubbles, circuit patterns, neon, "AI" imagery
  or any visible user interface.
- Over-smoothed skin, plastic faces, perfect symmetry, extra or merged fingers, warped tools,
  impossible reflections, dreamy haze, heavy teal-and-orange grading, HDR halos, bokeh balls.
- Fake perfect staging: no spotless showroom look, no models posing with fake smiles.

**Layout**

Most images sit behind website text or a small card. Each brief states the **safe area**, where
the main subject must be. Keep the other areas calm and low in detail, with no faces or important
objects there.

---

## Images

### 1. HVAC hero photo

- **ID:** `hvac-hero`
- **File:** `industries/hvac-technician-servicing-condenser.png`
- **Page and section:** HVAC page (`/industries/hvac/`), top of the page beside the headline
  "AI automation and websites for HVAC companies"
- **Shown:** cropped to 8:7 on desktop and square on phones. A small white card covers the
  bottom-right quarter.
- **Safe area:** technician and unit in the left two-thirds and upper half. The bottom-right
  quarter is plain lawn or siding.
- **Alt text:** HVAC technician checking an outdoor air conditioning unit beside a suburban
  house on a summer afternoon
- **Prompt:**
  > Realistic photograph, late afternoon in July, side yard of a two-story American suburban
  > house with beige vinyl siding. An HVAC technician in his forties, plain navy work shirt with
  > no logo, work boots and safety glasses pushed up on his forehead, kneels beside a residential
  > outdoor AC condenser on a concrete pad. The condenser's side panel is removed and he is
  > checking the wiring with a multimeter, concentrating. A canvas tool bag sits open on the grass.
  > A garden hose is coiled against the wall, and the lawn is slightly patchy. Warm low sunlight
  > comes from the left. 35 mm lens at eye level, f/4, natural colors. Subject in the left
  > two-thirds of the frame. The bottom-right corner is plain grass. No text or logos anywhere.

### 2. HVAC industry card photo

- **ID:** `hvac-panel`
- **File:** `industries/hvac-technician-homeowner-driveway.png`
- **Page and section:** home page "Built around how your industry works" (HVAC card) and the
  Industries page (`/industries/`) "Choose your industry" (HVAC card).
- **Shown:** 16:10, full image, no overlay.
- **Safe area:** both people in the middle 70% of the frame.
- **Alt text:** HVAC technician talking with a homeowner in a driveway next to a white service
  van
- **Prompt:**
  > Realistic photograph, mid-morning, driveway of a brick American suburban home. A female HVAC
  > technician in her thirties, plain gray work polo with no logo, holds a closed tablet case at
  > her side while listening to a homeowner in his sixties wearing a flannel shirt, who points
  > toward the back of the house. A plain white cargo van with no markings is parked behind them,
  > its side door open, showing shelves of parts and copper fittings. Hydrangeas and a mailbox
  > without numbers are near the curb. Soft overcast daylight, 50 mm lens, f/4, candid, neither
  > person looking at the camera. No text, numbers, logos or license plates.

### 3. Med spa industry card photo

- **ID:** `med-spa-panel`
- **File:** `industries/med-spa-consultation-room.png`
- **Page and section:** home page "Built around how your industry works" (Med Spas card) and the
  Industries page (`/industries/`) "Choose your industry" (Med Spas card). This replaces the reception photo that is now
  repeated on three pages.
- **Shown:** 16:10, full image, no overlay.
- **Safe area:** both people in the middle 70% of the frame.
- **Alt text:** Med spa provider talking through a treatment plan with a client in a bright
  consultation room
- **Prompt:**
  > Realistic photograph inside a small, modern med spa consultation room in the United States.
  > A provider in her forties in navy scrubs sits on a rolling stool and talks with a client in
  > her thirties in a cream sweater. The client sits in a padded treatment chair with its back
  > raised. The provider holds a closed paper folder and gestures while explaining. Soft daylight
  > from a frosted window, a small white cabinet, a mirror, a plant and a box of tissues. The
  > room looks used, not like a showroom. 35 mm lens, f/2.8, natural skin texture, candid
  > conversation, no one looking at the camera. No screens, text, logos or product labels.

### 4. Home hero: example home-services website

- **ID:** `example-home-services`
- **File:** `examples/example-site-home-services-visit.png`
- **Page and section:** home page hero, beside "AI automation and websites that answer, book and
  follow up for you." This is the photo inside the example website "Your Business: Get a quote
  without the phone tag".
- **Shown:** inside a small browser frame at 16:9.4. The headline covers the left 40% and a
  quote form covers the right 35%.
- **Safe area:** the main subject in the middle third, from 35% to 65% across.
- **Alt text:** none. The browser frame already describes the example to screen readers, so this
  photo stays decorative.
- **Prompt:**
  > Realistic photograph of the front porch of a gray craftsman-style American house on a bright
  > spring morning. In the center of the frame, a friendly home-service technician in a plain
  > olive work jacket with no logo, holding a toolbox, shakes hands with a homeowner in her
  > fifties who stands in the open front door. Potted plants are on the steps. The left and right
  > thirds are calm and slightly darker: porch columns, siding and a shrub, with no faces. 35 mm
  > lens, f/5.6, natural daylight. No text, house numbers or logos.

### 5. Home "Three ways we help" card: example local business website

- **ID:** `example-storefront`
- **File:** `examples/example-site-local-storefront.png`
- **Page and section:** home page "Three ways we help". This is the photo inside the Website
  Development card's example site "Reliable service, booked in minutes".
- **Shown:** 16:9.4 browser frame. Text covers the bottom-left half.
- **Safe area:** the right half.
- **Alt text:** none. The photo is decorative inside the labelled example.
- **Prompt:**
  > Realistic photograph of a small independent service business on an American main street,
  > such as a repair shop with a big front window, on a sunny weekday morning. The brick building
  > has a dark green awning with no writing. Through the window you can see a counter and shelves.
  > The owner, a man in his fifties in an apron, is sweeping the sidewalk on the right side of the
  > frame. The left half is a calm stretch of brick wall and sidewalk in soft shade. 35 mm lens,
  > f/5.6, natural color. No signs, letters, numbers or logos anywhere.

### 6. Website Development hero: example landscaping website

- **ID:** `example-landscaping`
- **File:** `examples/example-site-landscaped-front-yard.png`
- **Page and section:** Website Development page (`/services/website-development/`), top of the
  page beside "Website development for small service businesses". This is the photo inside the example site "Harborview: Yards people slow down to look at",
  shown on a laptop frame and a phone frame.
- **Shown:** 16:9.4 on the laptop. The headline covers the left half and a phone frame covers
  the lower part of the right quarter. A tall 9:14 crop is used inside the phone frame.
- **Safe area:** the focal point (path and flower bed) centered, between 45% and 65% across, with
  the tree in the upper right. This works in both crops.
- **Alt text:** none. The photo is decorative inside the labelled example.
- **Prompt:**
  > Realistic photograph of a freshly landscaped front yard of a white American colonial house at
  > golden hour. A curved flagstone path leads through low boxwood hedges, ornamental grasses and
  > a bed of purple salvia and white hydrangeas, with fresh dark mulch, in the center of the frame.
  > A young maple tree is in the upper right. The house is partly visible behind and slightly out of focus. The left side is
  > open, softly lit lawn. No people. 35 mm lens, f/5.6, warm but true-to-life color. No text,
  > house numbers or logos.

### 7. Website Development "Business websites": example plumbing website

- **ID:** `example-plumbing`
- **File:** `examples/example-site-plumber-kitchen-sink.png`
- **Page and section:** Website Development page, "Start new, fix what you have, or go custom",
  first service ("Business websites"). This is the photo inside the example site "Oakridge: Leaks fixed right, usually
  the same day".
- **Shown:** 16:9.4. Text covers the bottom-left half.
- **Safe area:** the plumber in the right half.
- **Alt text:** none. The photo is decorative inside the labelled example.
- **Prompt:**
  > Realistic photograph inside an ordinary American family kitchen with white shaker cabinets
  > and a quartz counter, midday window light. On the right side of the frame, a plumber in his
  > thirties in a plain charcoal work shirt with no logo kneels at the open cabinet under the
  > sink, tightening a supply line with an adjustable wrench. A towel and a small bucket are on
  > the floor, and a flashlight leans against the cabinet. The left half shows the countertop,
  > a fruit bowl and the window, softly out of focus. 35 mm lens, f/4, natural colors. No text,
  > logos or product labels.

### 8. Website Development "Landing pages": example AC tune-up page

- **ID:** `example-ac-tune-up`
- **File:** `examples/example-site-ac-tune-up.png`
- **Page and section:** Website Development page, "Start new, fix what you have, or go custom",
  service "Landing pages". This is the photo
  inside the example page "Spring tune-up, $89" with a booking form.
- **Shown:** 16:9.4. A headline covers the left 40% and a form covers the right 35%.
- **Safe area:** the middle third.
- **Alt text:** none. The photo is decorative inside the labelled example.
- **Prompt:**
  > Realistic close-up photograph, spring morning, of a technician's gloved hands connecting a
  > set of refrigerant manifold gauges to the service valves of a residential outdoor AC unit.
  > The gauges hang at the center of the frame, with blue and red hoses. The top of the unit
  > shows its fan grille. Fresh green grass and a mulch bed are behind, softly blurred. The left
  > and right thirds are calm: unit casing, grass and siding. 50 mm lens, f/3.5, natural light.
  > The gauge faces are blurred, so no readable numbers. No text or logos.

### 9. HVAC "An HVAC website that answers…": example HVAC website

- **ID:** `example-hvac-house`
- **File:** `examples/example-site-house-summer-evening.png`
- **Page and section:** HVAC page, section "An HVAC website that answers 'do you come out
  here?'". This is the photo inside the example site "Northgate Air: AC out? Get on tomorrow's
  schedule.", shown on a laptop frame and a phone frame.
- **Shown:** 16:9.4 on the laptop, with the headline on the left 40% and a form on the right 35%.
  A phone frame covers the lower right corner, and a tall 9:14 crop is used inside it.
- **Safe area:** the house between 35% and 65% across.
- **Alt text:** none. The photo is decorative inside the labelled example.
- **Prompt:**
  > Realistic photograph of a two-story American suburban house at blue hour on a hot summer
  > evening. Warm light glows in a few windows, and one upstairs window has its blinds half
  > closed. An outdoor AC condenser sits on a pad at the side of the house. The lawn is a little
  > dry from the heat, and a streetlight glows softly. The house is centered. The left and right
  > edges are darker sky, trees and lawn. 35 mm lens on a tripod, natural low-light rendering, no
  > glow effects. No people, text, house numbers or logos.

### 10. Med spa "Med spa website development…": example clinic website

- **ID:** `example-med-spa`
- **File:** `examples/example-site-med-spa-lounge.png`
- **Page and section:** Med spa page (`/industries/med-spas/`), website section. This is the
  photo inside the example site "Lumen Aesthetics: Feel like yourself, well rested". It replaces
  the reused reception photo.
- **Shown:** 16:9.4. Text covers the bottom-left half.
- **Safe area:** the right half.
- **Alt text:** none. The photo is decorative inside the labelled example.
- **Prompt:**
  > Realistic photograph of the waiting lounge of a calm, upscale med spa in the United States,
  > mid-morning. On the right half: a light oak reception counter with a small orchid, two
  > boucle armchairs, a side table with a carafe of water and glasses, and soft daylight through
  > sheer curtains. Limestone-colored walls with a subtle plaster texture. A receptionist,
  > slightly out of focus, works at the counter in the background. The left half is a softly lit,
  > plain wall and floor. 35 mm lens, f/4, natural color. No text, logos, product labels or
  > screens.

### 11–12. Optional: refresh the two existing med spa photos

The current med spa hero and "challenges" photos are acceptable. Make these only if you want them
to match the new set. Square **1024 × 1024**.

**11. `med-spa-hero` (optional)**

- **File:** `optional/med-spa-front-desk-welcome.png`
- **Page and section:** Med spa page hero, beside "Turn after-hours inquiries into booked
  consultations." It is cropped to 10:11 on desktop and 5:4 on phones. A chat card overlaps the
  bottom-left corner.
- **Safe area:** both people in the upper two-thirds and right of center.
- **Alt text:** Med spa receptionist welcoming a client at the front desk
- **Prompt:**
  > Realistic photograph at the front desk of a bright American med spa. A receptionist in her
  > twenties in a simple black top smiles and greets a client in her forties who has just
  > arrived, holding her car keys and a tote bag. The desk is light oak with a small plant. The
  > background is calm and slightly blurred. Natural window light, 35 mm lens, f/2.8, real skin
  > texture, candid moment. No screens, text or logos. The bottom-left third is plain desk front.

**12. `med-spa-challenge` (optional)**

- **File:** `optional/med-spa-patient-waiting-evening.png`
- **Page and section:** Med spa page, section "Where med spas lose bookings". It is
  cropped to 10:11, square or 6:5.
- **Safe area:** the face and phone in the center.
- **Alt text:** A woman on a sofa in the evening looks at her phone while she waits for a reply
- **Prompt:**
  > Realistic photograph in a cozy American living room at 9 PM. A woman in her thirties in an
  > oversized knit sweater sits on a sofa and looks at her phone with a slightly impatient
  > expression, as if waiting for a reply. A table lamp gives warm light, and a mug of tea is on
  > the side table. The phone screen faces her, so it is not visible. 50 mm lens, f/2.8, natural
  > low light, real skin texture. No text or logos.

---

## For Claude: how these go into the site

When the zip comes back:

1. Convert each PNG to WebP (quality about 78, 1536 px wide) and save it under the same name in
   `public/images/industries/`, `public/images/examples/` or `public/images/med-spa/`.
2. Use real photos in these places:
   - **HVAC hero:** `HvacHeroVisual` uses `next/image` with `priority`, because this is the
     largest element on the page. Use `alt` from the manifest and set `object-position` to keep
     the technician clear of the request card.
   - **Industry cards:** use the HVAC and med spa photos in `IndustryPanels`, with their alt text.
   - **Example websites:** add an image path to the example-site content type (`SitePreviewContent`),
     with `alt=""` because the frame carries the label. Set `object-position` for each phone crop.
     Remove the drawn scenes in `Scenes.tsx` and `HouseScene.tsx` once nothing uses them.
3. Recapture the three case-study screenshots in `public/images/case-studies/`. They still show
   the design from before the December 29–30 redesign. They are real screenshots, not generated.
4. Check the pages on phone, tablet and desktop, keep Lighthouse performance at 90 or above, and
   run `npm run test`, `npm run build` and `npm run test:e2e`.
5. Do not present these photos as clients or the NivoCraft team. The example sites are already
   labelled as examples.
