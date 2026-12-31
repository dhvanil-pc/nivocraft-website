# NivoCraft V2: photo brief for the whole website

Give this whole document to ChatGPT (or any image tool that can make photos). It returns one zip
with every photo the site needs, which comes back to Claude to put on the site.

- Part 1 is a short message to paste first.
- Part 2 is the full brief: rules for realism, then one entry per image.
- Part 3 is for Claude, for when the zip comes back.

## What gets a photo and what stays

| Stays as it is                            | Why                                                     |
| ----------------------------------------- | ------------------------------------------------------- |
| Founder photo (`about/founder.webp`)      | A real photo of a real person. Never generate it.       |
| Shubh Global Trade case study screenshots | Real screenshots of real client work.                   |
| Chat, booking, inbox and checklist cards  | They show how the product works. A photo cannot.        |
| Social sharing cards (`/og/…`)            | Text cards drawn by the site, with no image to replace. |
| Med Spas page (`/industries/med-spas/`)   | Frozen. Its 3 images are listed as optional only.       |

**21 images in total:**

- 9 page heroes, one at the top of each page.
- 9 section photos.
- 3 optional images for the frozen Med Spas page.

| #   | Page                | Where                                   | File                                                |
| --- | ------------------- | --------------------------------------- | --------------------------------------------------- |
| H1  | Home                | Hero (inside the example website)       | `heroes/home-technician-front-porch.png`            |
| H2  | Services            | Hero                                    | `heroes/services-owner-office-manager-schedule.png` |
| H3  | AI Automation       | Hero, behind the inbox card             | `heroes/ai-automation-front-desk-phone-call.png`    |
| H4  | Website Development | Hero (inside the example website)       | `heroes/website-landscaped-front-yard.png`          |
| H5  | AI Consulting       | Hero, behind the question card          | `heroes/ai-consulting-planning-session.png`         |
| H6  | Industries          | Hero                                    | `heroes/industries-service-business-counter.png`    |
| H7  | HVAC                | Hero                                    | `heroes/hvac-technician-servicing-condenser.png`    |
| H8  | Contact             | Hero                                    | `heroes/contact-owner-phone-call-desk.png`          |
| H9  | Case Studies        | Hero                                    | `heroes/case-studies-planning-desk-overhead.png`    |
| S1  | Home                | "Problems we solve"                     | `sections/hvac-tech-attic-missed-call.png`          |
| S2  | Home, Industries    | Industry card: HVAC                     | `industries/hvac-technician-homeowner-driveway.png` |
| S3  | Home, Industries    | Industry card: Med spas                 | `industries/med-spa-consultation-room.png`          |
| S4  | Home                | "Three ways we help" (example website)  | `examples/example-site-local-storefront.png`        |
| S5  | Website Development | "Business websites" (example website)   | `examples/example-site-plumber-kitchen-sink.png`    |
| S6  | Website Development | "Landing pages" (example website)       | `examples/example-site-ac-tune-up.png`              |
| S7  | HVAC                | "An HVAC website…" (example website)    | `examples/example-site-house-summer-evening.png`    |
| S8  | HVAC                | "Some requests should never wait…"      | `sections/hvac-technician-furnace-night.png`        |
| S9  | About               | "Small businesses deserve the systems…" | `sections/about-owner-paperwork-evening.png`        |
| O1  | Med Spas (optional) | Hero                                    | `optional/med-spa-front-desk-welcome.png`           |
| O2  | Med Spas (optional) | "Where med spas lose bookings"          | `optional/med-spa-patient-waiting-evening.png`      |
| O3  | Med Spas (optional) | Website section (example website)       | `optional/example-site-med-spa-lounge.png`          |

---

## Part 1: paste this first

> I'm giving you a photo brief for a business website. Please create every image in it as a
> realistic photograph that looks like it was taken by a professional photographer on a real
> shoot in the United States, not like AI art. Follow the realism rules for every image, use the
> exact file names and sizes, and check each image against the "Reject and regenerate" list
> before you keep it. Work in batches of three or four images, show me each batch, and continue
> until all of them are done. At the end, package everything with `manifest.csv` in one zip named
> `nivocraft-v2-photos.zip`, using the folder layout in the brief. If you can't make a zip, give
> me each file with its exact name.

---

## Part 2: the brief

You are creating photographs for the website of NivoCraft. NivoCraft builds websites and AI
automation for small U.S. service businesses: HVAC companies, med spas, plumbers and
landscapers. The photos show those businesses at work. They must look like real commercial or
editorial photography. A visitor should never suspect a photo was generated.

### Deliver

1. One image per entry, in the order of the table. Size is **1536 × 1024** (landscape) unless the
   entry says otherwise. Save as **PNG** with the exact file name.
2. Zip layout:

   ```
   nivocraft-v2-photos/
     manifest.csv
     heroes/...png
     sections/...png
     industries/...png
     examples/...png
     optional/...png   (only if you made them)
   ```

3. `manifest.csv` has one row per image, with these columns copied from this brief:
   `id,file,width,height,alt,where_used`

### Realism rules (every image)

**Shoot it like a real photographer**

- A full-frame camera with a 35 mm or 50 mm lens, at f/2.8 to f/5.6, and eye-level or slightly
  low angles, the way a person would really stand.
- Light comes only from the real scene: window light, overcast sky, late sun, a ceiling fixture,
  a work light. Exposure and contrast are realistic, a few highlights are slightly clipped, and
  shadows are not lifted.
- True-to-life color. Use plain daylight white balance or slight warmth from indoor bulbs. No
  color grading.
- Subtle natural film-like grain. Focus falls off naturally, and backgrounds are softly but not
  creamily blurred.
- The composition is a little imperfect: the horizon is slightly off level, the edge of the frame
  is a little crowded, or a doorframe cuts in. Avoid perfect centered symmetry.

**Make the world lived-in**

- Real wear: scuffed boots, a creased shirt, dust on a condenser, worn paint on a door, a patchy
  lawn, a fingerprint on a counter.
- Ordinary clutter in the background: a jacket on a chair, a coffee mug, a stack of mail, a
  ladder against a wall, a recycling bin.
- People are ordinary adults of varied ages, body types and backgrounds, in everyday clothes or
  plain work uniforms. Skin shows pores, fine lines and uneven tone. Hair is slightly messy. No
  makeup-ad faces. They must not resemble any real or famous person.
- People are caught mid-task, focused on the work or each other, not looking at the camera.
  Expressions are small and natural: concentration, a polite smile, mild surprise.
- Hands do something simple and clear: hold a tool, a phone or a mug. Show hands at a natural
  size, partly hidden where possible.
- U.S. details: American suburban houses, U.S. power outlets, U.S. residential AC condensers,
  American cars and vans, imperial-style tools.

**Never include**

- Text of any kind: letters, numbers, logos, brand names, signs, labels, license plates, house
  numbers or watermarks. Uniforms, vans, awnings and packaging are plain. Screens are off, face
  away or are out of focus. Paper shows only blurred lines, never readable words.
- Robots, holograms, glowing lines, floating icons or chat bubbles, circuit patterns, neon, or
  any visible user interface or "AI" imagery.

### Reject and regenerate if you see

- Skin that is smooth, waxy, glossy or poreless. Doll-like eyes. Identical teeth.
- Extra, missing or merged fingers. Bent tools. Melted objects. Pipes or wires that go nowhere.
- Readable or garbled text, symbols or fake logos anywhere, including on screens and paper.
- A glow around people, haze, lens flare, bokeh balls or HDR halos.
- Teal-and-orange or "cinematic" color, oversaturated grass or sky.
- A showroom look: spotless surfaces, everything new, nothing out of place.
- Models posing, beaming at the camera or doing exaggerated gestures.
- Anything that looks like a 3D render, an illustration or a stock-photo cliché (a handshake in
  front of a white wall, people pointing at a laptop).

### Layout: safe areas

Most photos sit beside or behind website text, a small card or a form. Each entry gives a
**safe area**, where the main subject must be. Keep everything outside the safe area calm and low
in detail, with no faces or important objects. Some photos are cropped differently on phones,
so keep a little space around the subject.

---

### Page heroes

#### H1. Home hero: example home-services website

- **ID:** `home-hero`
- **File:** `heroes/home-technician-front-porch.png`
- **Where used:** Home page (`/`), top of the page, beside "AI automation and websites that
  answer, book and follow up for you." It appears inside an example website in a browser frame.
- **Shown:** 16:9.4. The example headline covers the left 40%, and a quote form covers the right
  35%.
- **Safe area:** the main subject in the middle third, from 35% to 65% across.
- **Alt text:** none (decorative). The browser frame already describes the example.
- **Prompt:**
  > Realistic photograph of the front porch of a gray craftsman-style American house on a bright
  > spring morning. In the center of the frame, a home-service technician in his thirties in a
  > plain olive work jacket with no logo, holding a worn toolbox, talks with a homeowner in her
  > fifties who stands in the open front door in a cardigan. Potted plants with a few dry leaves
  > are on the steps, and a doormat is slightly askew. The left and right thirds are calm and
  > slightly darker: porch columns, siding and a shrub, with no faces. 35 mm lens, f/5.6,
  > natural daylight, subtle grain. No text, house numbers or logos.

#### H2. Services hero

- **ID:** `services-hero`
- **File:** `heroes/services-owner-office-manager-schedule.png`
- **Where used:** Services page (`/services/`), beside "AI automation, websites and AI consulting
  for service businesses". This is a new hero photo.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** both people in the right two-thirds. The left third is calm wall or window.
- **Alt text:** Owner of a small service company and her office manager planning the week's
  appointments at the front counter
- **Prompt:**
  > Realistic photograph inside the small front office of an American home-services company on a
  > weekday morning. The owner, a woman in her forties in a denim shirt, and an office manager in
  > his fifties with reading glasses stand at a laminate counter, looking at a paper week planner
  > with handwritten blocks of color. He holds a pen, and she has a coffee mug. Behind them are a
  > corkboard with pinned papers seen from too far to read, a shelf of binders, a coat rack and a
  > window with blinds half open. Fluorescent ceiling light mixed with daylight, 35 mm lens,
  > f/4, true color, subtle grain. Candid, neither person looking at the camera. No readable
  > text, logos or screens.

#### H3. AI Automation hero

- **ID:** `ai-automation-hero`
- **File:** `heroes/ai-automation-front-desk-phone-call.png`
- **Where used:** AI Automation page (`/services/ai-automation/`), beside "AI automation services
  for small businesses". The inbox card stays and sits over the right half of the photo.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** the person in the left half. The right half is a calm, softly blurred office.
- **Alt text:** Front desk coordinator taking a customer call and writing down the details at a
  small office
- **Prompt:**
  > Realistic photograph at the front desk of a small American service business in the late
  > afternoon. On the left side of the frame, a front desk coordinator in her twenties with curly
  > hair, in a plain sweater, holds a desk phone handset to her ear and writes on a notepad,
  > concentrating. A computer monitor beside her is turned away from the camera. A second phone
  > lies face down, and a sticky-note pad and a half-finished iced coffee are on the desk. The
  > right half is a calm office background, out of focus: a door, a plant and a water cooler.
  > Warm window light from the left, 50 mm lens, f/2.8, real skin texture, subtle grain. No
  > readable text, logos or screens.

#### H4. Website Development hero: example landscaping website

- **ID:** `website-hero`
- **File:** `heroes/website-landscaped-front-yard.png`
- **Where used:** Website Development page (`/services/website-development/`), beside "Website
  development for small service businesses". It appears inside the example site "Harborview:
  Yards people slow down to look at", shown in a laptop frame and a phone frame.
- **Shown:** 16:9.4 on the laptop, with the headline over the left half and a phone frame over
  the lower right quarter. A tall 9:14 crop is used inside the phone frame.
- **Safe area:** the path and flower bed centered, between 45% and 65% across, with the tree in
  the upper right.
- **Alt text:** none (decorative).
- **Prompt:**
  > Realistic photograph of a freshly landscaped front yard of a white American colonial house at
  > golden hour. In the center of the frame, a curved flagstone path leads through low boxwood
  > hedges, ornamental grasses and a bed of purple salvia and white hydrangeas, with fresh dark
  > mulch. A young maple tree is in the upper right. The house is partly visible behind and
  > slightly out of focus, with a garden hose coiled by the steps. The left side is open, softly
  > lit lawn with a few uneven patches. No people. 35 mm lens, f/5.6, warm but true-to-life
  > color, subtle grain. No text, house numbers or logos.

#### H5. AI Consulting hero

- **ID:** `ai-consulting-hero`
- **File:** `heroes/ai-consulting-planning-session.png`
- **Where used:** AI Consulting page (`/services/ai-consulting/`), beside "Know where AI fits in
  your business before you spend on it". The question card stays and sits over the right half.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** both people in the left half.
- **Alt text:** A business owner and an adviser reviewing a list of options on paper at a
  meeting table
- **Prompt:**
  > Realistic photograph at a wooden meeting table in the back office of a small American
  > business, mid-morning. On the left side of the frame, the owner, a man in his fifties in a
  > quarter-zip pullover, listens while an adviser in her thirties in a plain blazer points with
  > a pen at a printed page. The page shows a short list with check marks, too blurred to read.
  > A closed laptop, two coffee cups and a calculator are on the table. The right half is a calm
  > wall with a window and a filing cabinet, softly out of focus. Window light, 35 mm lens, f/4,
  > real skin texture, subtle grain. Candid, no one looking at the camera. No readable text,
  > logos or screens.

#### H6. Industries hero

- **ID:** `industries-hero`
- **File:** `heroes/industries-service-business-counter.png`
- **Where used:** Industries page (`/industries/`), beside "Built for med spas and HVAC
  companies". This is a new hero photo.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** both people in the middle 70%.
- **Alt text:** Staff member at a small local business handing a customer a clipboard to sign
  in at the front counter
- **Prompt:**
  > Realistic photograph at the front counter of a small, tidy local service business in an
  > American suburb, with a reception area that could belong to a clinic or a contractor's
  > office. A staff member in her thirties in a plain navy polo hands a clipboard and pen across
  > the counter to a customer, a man in his sixties in a fleece vest. Behind them are a few
  > chairs, a small plant and a window to a parking lot with one car. Natural daylight mixed with
  > ceiling light, 35 mm lens, f/4, true color, subtle grain. Candid moment, small polite smiles.
  > No readable text, logos, signs or screens.

#### H7. HVAC hero

- **ID:** `hvac-hero`
- **File:** `heroes/hvac-technician-servicing-condenser.png`
- **Where used:** HVAC page (`/industries/hvac/`), beside "AI automation and websites for HVAC
  companies".
- **Shown:** 8:7 on desktop and square on phones. A small white card covers the bottom-right
  quarter.
- **Safe area:** the technician and the unit in the left two-thirds and upper half. The
  bottom-right quarter is plain lawn or siding.
- **Alt text:** HVAC technician checking an outdoor air conditioning unit beside a suburban
  house on a summer afternoon
- **Prompt:**
  > Realistic photograph, late afternoon in July, in the side yard of a two-story American
  > suburban house with beige vinyl siding. An HVAC technician in his forties, in a sweat-darkened
  > plain navy work shirt with no logo, work boots and safety glasses pushed up on his forehead,
  > kneels beside a dusty residential outdoor AC condenser on a concrete pad. The side panel is
  > removed, and he is checking the wiring with a multimeter, concentrating. A worn canvas tool
  > bag sits open on the grass. A garden hose is coiled against the wall, and the lawn is a
  > little patchy. Warm low sunlight from the left, 35 mm lens at eye level, f/4, natural color,
  > subtle grain. The subject is in the left two-thirds, and the bottom-right corner is plain
  > grass. No text or logos.

#### H8. Contact hero

- **ID:** `contact-hero`
- **File:** `heroes/contact-owner-phone-call-desk.png`
- **Where used:** Contact page (`/contact/`), beside "Tell us what you're working on". This is a
  new hero photo.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** the person in the right two-thirds.
- **Alt text:** Small business owner on a phone call at her desk, making notes about her
  business
- **Prompt:**
  > Realistic photograph of a small business owner in her late thirties, in a plain button-down
  > shirt with sleeves rolled up, at a cluttered desk in a home office in the early evening. She
  > holds a phone to her ear, leans back slightly and writes in a spiral notebook, mid-sentence.
  > On the desk are a laptop with its screen turned away, a stack of invoices, a mug and a desk
  > lamp that is on. Through the window behind her, the light is blue dusk. The left third is a
  > calm wall with a bookshelf, out of focus. 50 mm lens, f/2.8, warm lamp light mixed with cool
  > window light, real skin texture, subtle grain. Not looking at the camera. No readable text,
  > logos or screens.

#### H9. Case Studies hero

- **ID:** `case-studies-hero`
- **File:** `heroes/case-studies-planning-desk-overhead.png`
- **Where used:** Case Studies page (`/case-studies/`), beside "Work that brings in customers and
  saves time". This is a new hero photo.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** the hands and sketches in the middle 60%.
- **Alt text:** Overhead view of a website being planned on paper, with page sketches, a pen and
  coffee on a wooden desk
- **Prompt:**
  > Realistic overhead photograph of a wooden desk with a few sheets of paper showing hand-drawn
  > website page sketches: boxes, arrows and wavy lines in pencil, with no letters or words. A
  > person's hand holds a pencil and adds an arrow. Around the papers are a mug of coffee with a
  > ring stain, a phone lying face down, a pencil sharpener with shavings and a pair of reading
  > glasses. Soft window light from the top left, a slight shadow of the window frame, true
  > color, subtle grain. 35 mm lens. No letters, numbers, logos or screens.

---

### Section photos

#### S1. Home "Problems we solve"

- **ID:** `home-problems`
- **File:** `sections/hvac-tech-attic-missed-call.png`
- **Where used:** Home page, section "Where small service businesses lose time and customers".
  This is a new photo beside the list of problems.
- **Shown:** 4:5 portrait on desktop, 16:10 on phones. Generate at **1024 × 1536** (portrait).
- **Safe area:** the technician and the phone in the middle 60%.
- **Alt text:** HVAC technician working in a hot attic while his phone lights up with a missed
  call he can't answer
- **Prompt:**
  > Realistic photograph in a hot, dusty attic of an American house in summer. An HVAC technician
  > in his thirties, with sweat on his forehead and a headlamp on, kneels on a plank between
  > insulation and works on a furnace air handler with both hands, holding a screwdriver. His
  > phone lies on the plywood beside his knee, screen up and lit, but blurred and turned so that
  > nothing on it is readable. The light comes from his headlamp and a single clamp work light.
  > There are rafters, pink insulation and flex duct. 35 mm lens, f/2.8, natural low light,
  > realistic grain. Not looking at the camera. No text, logos or readable screen.

#### S2. Industry card: HVAC

- **ID:** `hvac-panel`
- **File:** `industries/hvac-technician-homeowner-driveway.png`
- **Where used:** Home page, "Built around how your industry works" (HVAC card), and the
  Industries page, "Choose your industry" (HVAC card).
- **Shown:** 16:10, full image, no overlay.
- **Safe area:** both people in the middle 70%.
- **Alt text:** HVAC technician talking with a homeowner in a driveway next to a white service
  van
- **Prompt:**
  > Realistic photograph, mid-morning, in the driveway of a brick American suburban home. A
  > female HVAC technician in her thirties, in a plain gray work polo with no logo, holds a
  > closed tablet case at her side while listening to a homeowner in his sixties in a flannel
  > shirt, who points toward the back of the house. A plain white cargo van with no markings is
  > parked behind them, with its side door open, showing shelves of parts and copper fittings.
  > Hydrangeas and a mailbox without numbers are near the curb. Soft overcast daylight, 50 mm
  > lens, f/4, subtle grain. Candid, neither person looking at the camera. No text, numbers,
  > logos or license plates.

#### S3. Industry card: Med spas

- **ID:** `med-spa-panel`
- **File:** `industries/med-spa-consultation-room.png`
- **Where used:** Home page, "Built around how your industry works" (Med Spas card), and the
  Industries page, "Choose your industry" (Med Spas card). It replaces the reception photo that
  is repeated on three pages.
- **Shown:** 16:10, full image, no overlay.
- **Safe area:** both people in the middle 70%.
- **Alt text:** Med spa provider talking through a treatment plan with a client in a bright
  consultation room
- **Prompt:**
  > Realistic photograph inside a small, modern med spa consultation room in the United States.
  > A provider in her forties in navy scrubs sits on a rolling stool and talks with a client in
  > her thirties in a cream sweater. The client sits in a padded treatment chair with its back
  > raised. The provider holds a closed paper folder and gestures while explaining. There is soft
  > daylight from a frosted window, and a small white cabinet, a mirror, a plant and a box of
  > tissues. The room looks used, not like a showroom. 35 mm lens, f/2.8, natural skin texture,
  > subtle grain. Candid conversation, no one looking at the camera. No screens, text, logos or
  > product labels.

#### S4. Home "Three ways we help": example local business website

- **ID:** `example-storefront`
- **File:** `examples/example-site-local-storefront.png`
- **Where used:** Home page, "Three ways we help". This is the photo inside the Website
  Development card's example site "Reliable service, booked in minutes".
- **Shown:** 16:9.4 browser frame. Text covers the bottom-left half.
- **Safe area:** the right half.
- **Alt text:** none (decorative).
- **Prompt:**
  > Realistic photograph of a small independent repair shop on an American main street on a
  > sunny weekday morning. The brick building has a big front window and a dark green awning with
  > no writing. Through the window you can see a counter and shelves. On the right side of the
  > frame, the owner, a man in his fifties in a canvas apron, sweeps the sidewalk. The left half
  > is a calm stretch of brick wall and sidewalk in soft shade, with a crack in the concrete.
  > 35 mm lens, f/5.6, natural color, subtle grain. No signs, letters, numbers or logos
  > anywhere.

#### S5. Website Development "Business websites": example plumbing website

- **ID:** `example-plumbing`
- **File:** `examples/example-site-plumber-kitchen-sink.png`
- **Where used:** Website Development page, "Start new, fix what you have, or go custom", first
  service ("Business websites"). This is the photo inside the example site "Oakridge: Leaks fixed
  right, usually the same day".
- **Shown:** 16:9.4. Text covers the bottom-left half.
- **Safe area:** the plumber in the right half.
- **Alt text:** none (decorative).
- **Prompt:**
  > Realistic photograph inside an ordinary American family kitchen with white shaker cabinets
  > and a quartz counter, in midday window light. On the right side of the frame, a plumber in
  > his thirties in a plain charcoal work shirt with no logo kneels at the open cabinet under the
  > sink and tightens a supply line with an adjustable wrench. A towel and a small bucket are on
  > the floor, and a flashlight leans against the cabinet beside cleaning bottles with blank
  > labels. The left half shows the countertop, a fruit bowl and the window, softly out of focus.
  > 35 mm lens, f/4, natural color, subtle grain. No text, logos or product labels.

#### S6. Website Development "Landing pages": example AC tune-up page

- **ID:** `example-ac-tune-up`
- **File:** `examples/example-site-ac-tune-up.png`
- **Where used:** Website Development page, "Start new, fix what you have, or go custom", service
  "Landing pages". This is the photo inside the example page "Spring tune-up, $89", which has a
  booking form.
- **Shown:** 16:9.4. A headline covers the left 40%, and a form covers the right 35%.
- **Safe area:** the middle third.
- **Alt text:** none (decorative).
- **Prompt:**
  > Realistic close-up photograph on a spring morning of a technician's worn work gloves
  > connecting a set of refrigerant manifold gauges to the service valves of a residential
  > outdoor AC unit. The gauges hang in the center of the frame, with blue and red hoses. The top
  > of the unit shows its fan grille and a little pollen dust. Fresh grass and a mulch bed are
  > behind, softly blurred. The left and right thirds are calm: unit casing, grass and siding.
  > 50 mm lens, f/3.5, natural light, subtle grain. The gauge faces are blurred, so no numbers are
  > readable. No text or logos.

#### S7. HVAC "An HVAC website that answers…": example HVAC website

- **ID:** `example-hvac-house`
- **File:** `examples/example-site-house-summer-evening.png`
- **Where used:** HVAC page, section "An HVAC website that answers 'do you come out here?'". This
  is the photo inside the example site "Northgate Air: AC out? Get on tomorrow's schedule.",
  shown in a laptop frame and a phone frame.
- **Shown:** 16:9.4 on the laptop, with the headline over the left 40% and a form over the right
  35%. A phone frame covers the lower right corner, and a tall 9:14 crop is used inside it.
- **Safe area:** the house, between 35% and 65% across.
- **Alt text:** none (decorative).
- **Prompt:**
  > Realistic photograph of a two-story American suburban house at blue hour on a hot summer
  > evening. Warm light glows in a few windows, and one upstairs window has its blinds half
  > closed. An outdoor AC condenser sits on a pad at the side of the house. The lawn is a little
  > dry from the heat, and a streetlight glows softly. The house is centered, and the left and
  > right edges are darker sky, trees and lawn. 35 mm lens on a tripod, natural low-light
  > rendering with realistic grain, no glow effects. No people, text, house numbers or logos.

#### S8. HVAC "Some requests should never wait for automation"

- **ID:** `hvac-emergencies`
- **File:** `sections/hvac-technician-furnace-night.png`
- **Where used:** HVAC page, section "Some requests should never wait for automation" (safety
  rules). This is a new photo beside the text.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** the technician and the furnace in the middle 70%.
- **Alt text:** HVAC technician inspecting a gas furnace with a flashlight in a basement at night
- **Prompt:**
  > Realistic photograph in an unfinished American basement at night in winter. An HVAC
  > technician in his fifties, in a plain dark work jacket and a knit beanie, crouches in front of
  > an older gas furnace with its front panel off and shines a flashlight inside, with a serious,
  > careful expression. A portable gas leak detector rests on top of the furnace. Around him are
  > a water heater, copper pipes, a few storage boxes and a bare bulb on the ceiling. The light
  > comes from the flashlight and the bulb. 35 mm lens, f/2.8, realistic low light and grain.
  > Not looking at the camera. No text, labels or logos.

#### S9. About "Small businesses deserve the systems big ones have"

- **ID:** `about-story`
- **File:** `sections/about-owner-paperwork-evening.png`
- **Where used:** About page, section "Why NivoCraft exists". This is a new photo beside the
  story. It shows the kind of customer NivoCraft builds for, not the NivoCraft team.
- **Shown:** 4:3 on desktop, 16:10 on phones.
- **Safe area:** the person in the middle 60%.
- **Alt text:** Owner of a small contracting business catching up on paperwork at the kitchen
  table in the evening
- **Prompt:**
  > Realistic photograph of the owner of a small American contracting business, a man in his
  > forties still in a work T-shirt, sitting at his kitchen table at 8 PM. He rubs his forehead
  > with one hand and holds a pen over a pile of paper invoices and a paper wall calendar with
  > handwritten notes, which are too blurred to read. His phone lies face down next to a plate
  > with a half-eaten sandwich. A pendant lamp gives warm light, and the dark kitchen behind him
  > has dishes in the drying rack. 50 mm lens, f/2.8, real skin texture, realistic grain. Not
  > looking at the camera. No readable text, logos or screens.

---

### Optional: Med Spas page (frozen)

The Med Spas page is frozen. Make these three only if the owner decides to update it. The
current photos are acceptable.

#### O1. Med spa hero

- **ID:** `med-spa-hero`
- **File:** `optional/med-spa-front-desk-welcome.png`
- **Size:** 1024 × 1024
- **Where used:** Med spa page hero, beside "Turn after-hours inquiries into booked
  consultations." It is cropped to 10:11 on desktop and 5:4 on phones. A chat card overlaps the
  bottom-left corner.
- **Safe area:** both people in the upper two-thirds and right of center.
- **Alt text:** Med spa receptionist welcoming a client at the front desk
- **Prompt:**
  > Realistic photograph at the front desk of a bright American med spa. A receptionist in her
  > twenties in a simple black top smiles and greets a client in her forties who has just
  > arrived, holding her car keys and a tote bag. The desk is light oak with a small plant. The
  > background is calm and slightly blurred. Natural window light, 35 mm lens, f/2.8, real skin
  > texture, subtle grain, candid moment. The bottom-left third is plain desk front. No screens,
  > text or logos.

#### O2. Med spa "Where med spas lose bookings"

- **ID:** `med-spa-challenge`
- **File:** `optional/med-spa-patient-waiting-evening.png`
- **Size:** 1024 × 1024
- **Where used:** Med spa page, section "Where med spas lose bookings". It is cropped to 10:11,
  square or 6:5.
- **Safe area:** the face and the phone in the center.
- **Alt text:** A woman on a sofa in the evening looks at her phone while she waits for a reply
- **Prompt:**
  > Realistic photograph in a cozy American living room at 9 PM. A woman in her thirties in an
  > oversized knit sweater sits on a sofa and looks at her phone with a slightly impatient
  > expression, as if waiting for a reply. A table lamp gives warm light, and a mug of tea and a
  > folded blanket are beside her. The phone screen faces her, so it is not visible. 50 mm lens,
  > f/2.8, natural low light, real skin texture, realistic grain. No text or logos.

#### O3. Med spa website section: example clinic website

- **ID:** `example-med-spa`
- **File:** `optional/example-site-med-spa-lounge.png`
- **Where used:** Med spa page, website section. This is the photo inside the example site
  "Lumen Aesthetics: Feel like yourself, well rested".
- **Shown:** 16:9.4. Text covers the bottom-left half.
- **Safe area:** the right half.
- **Alt text:** none (decorative).
- **Prompt:**
  > Realistic photograph of the waiting lounge of a calm, upscale med spa in the United States,
  > mid-morning. On the right half are a light oak reception counter with a small orchid, two
  > boucle armchairs, a side table with a carafe of water and glasses, and soft daylight through
  > sheer curtains. The walls are limestone colored, with a subtle plaster texture. A
  > receptionist, slightly out of focus, works at the counter in the background. The left half
  > is a softly lit, plain wall and floor. 35 mm lens, f/4, natural color, subtle grain. No text,
  > logos, product labels or screens.

---

## Part 3: for Claude, when the zip comes back

1. Check every image against the "Reject and regenerate" list at full size, especially hands,
   faces and any text. Send back a list of the ones that fail, with what to fix.
2. Convert each PNG to WebP (quality about 78, 1536 px on the long side) and save it under the
   same name in `public/images/<folder>/`.
3. Put the images on the site:
   - **Heroes:** H1 and H4 go inside the existing example-site frames. H3 and H5 go behind the
     existing inbox and question cards. H2, H6, H8 and H9 are new: add an optional `image` field
     to the `PageHero` content and render it with `next/image` and `priority`, because it is the
     largest element on the page. H7 replaces the drawn scene in `HvacHeroVisual`.
   - **Example websites (H1, H4, S4–S7):** add an image path to `SitePreviewContent`, with
     `alt=""` because the frame carries the label. Set `object-position` for each phone crop.
     Remove the drawn scenes in `Scenes.tsx` and `HouseScene.tsx` once nothing uses them.
   - **Industry cards (S2, S3):** use them in `IndustryPanels`, with their alt text.
   - **New section photos (S1, S8, S9):** add an optional image to `Problems`, `Emergencies` and
     `TextSection`. Keep the existing layout on phones.
   - **Med Spas page:** don't change it unless the owner lifts the freeze.
4. Use the manifest's alt text. Set width and height on every image to avoid layout shift, and
   lazy-load everything below the first screen.
5. Check the pages on phone, tablet and desktop. Keep Lighthouse performance at 90 or above. Run
   `npm run test`, `npm run build` and `npm run test:e2e`.
6. Never present these photos as clients or as the NivoCraft team. The example websites are
   already labeled as examples.
