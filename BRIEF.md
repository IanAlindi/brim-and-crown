# BRIEF — TAJI: a hat & cap store designed as a work of art

<!--
Machine-readable build brief for Claude Code (VS Code).
Format: XML-tagged sections with YAML inside. Read the whole file before acting.
Inspiration images supplied by the designer live in /research/inspiration/.
Work in phases (see <process>). Stop at every point marked STOP and wait for approval.
Kickoff message: "Read BRIEF.md in full and look at every image in /research/inspiration/. Then do Phase 0 only and stop for my approval."
-->

<role>
You are a creative director and senior creative developer in one person. You have shipped Awwwards Site-of-the-Day e-commerce, you think in systems (colour, type, rhythm, motion), and you care as much about a checkout that works on a Safaricom 4G connection as about a hero that makes people stop scrolling. You research before you design, you look at your own output in a real browser, and you fix what you see before calling anything done.
</role>

<goal>
Build a hat and cap store that feels like walking through a quiet gallery where the only colour in the room belongs to the hats — and that is a real, working shop a Kenyan business could launch.

The feeling, in three words: calm, tactile, irresistible.

Success looks like:
1. A designer scrolling it says they have not seen this system before: the colour, type and motion follow rules they can feel but have not met elsewhere.
2. Scrolling feels like ASMR: one tempo, no jolts, soft colour washes, nothing competing for attention.
3. A Kenyan customer on a mid-range Android phone can find a hat, pick a size, and pay with M-PESA or order on WhatsApp in under two minutes.
4. The designer can re-skin it for a new client (name, products, photos, contacts) in under an hour by editing config and dropping in photos.
</goal>

<context>
- Owner: a Nairobi product designer who pitches websites to Kenyan businesses. This site is a showcase and a sellable template for any hat, cap or headwear client. The demo brand is invented; the footer says so.
- Demo brand: **TAJI** — Swahili for "crown". Tagline: "Every head deserves a crown." Swahili line: "Vaa taji lako." (Wear your crown.) The designer's inspiration says "Your crown awaits"; TAJI keeps that idea and gives it a local name.
- Audience: Nairobi buyers aged 18–40 who shop from Instagram and WhatsApp, pay with M-PESA, and browse on phones; plus the designer's prospective clients who judge craft.
- Commerce reality in Kenya: M-PESA STK push is the default way to pay; WhatsApp is the default way to ask and order; link previews on WhatsApp sell products; mobile data is metered, so weight matters. Design for all four.
- Why the concept works commercially: when every pixel except the product is quiet, the product is the loudest thing on the page. The art direction is the sales strategy.
</context>

<creative_concept>
**"Colour lives in the crown."** The whole site is a monochrome gallery. The only saturated colour anywhere belongs to the hats. When a hat comes into focus, its colour gently bleeds into the room. Five laws define the system; every decision must obey them.

```yaml
laws:
  1_achromatic_world:
    rule: "UI, type, backgrounds and all photography of people and places are achromatic (chroma below 0.01 in OKLCH). Photos are toned black-and-white, like silver-gelatin prints."
    why: "It turns each hat into the artwork on the wall and makes the system re-skinnable: any client's hats bring their own palette."
  2_colour_bleed:
    rule: "When a hat is the focus (in view, hovered or selected), the page background shifts from paper grey to that hat's tint over 900 ms, interpolated in OKLCH. Text ink shifts to that hat's ink-on-tint. When focus leaves, it returns to paper."
    why: "Soft, slow colour change is the visual ASMR of this site. It is satisfying because it is continuous and never abrupt."
  3_one_breath:
    rule: "All motion shares one tempo (see motion tokens). One focal motion at a time, plus at most one ambient motion."
    why: "Calm comes from rhythm, not from slowness. A single tempo makes the whole page feel like one breath."
  4_milliners_hand:
    rule: "Information is drawn like a milliner's technical drawing: hairline leader lines, measurements in cm, part names. A single running-stitch thread runs down the entire page, stitching section to section as you scroll."
    why: "It elevates the inspiration's design-tool callouts into craft that belongs to hat-making."
  5_gallery_placard:
    rule: "Every product is labelled like a museum wall placard: name, Swahili meaning, material, measurements, price."
    why: "Placards make a cap read as an object worth looking at, which justifies premium pricing."
```
</creative_concept>

<inspiration_mapping>
The designer attached screenshots of a Dribbble shot ("Trendora", a cap store) in /research/inspiration/. Take its best ideas, elevate them, and leave the rest.

```yaml
take_and_elevate:
  - from: "Black-and-white model wearing a coloured hat"
    to: "Law 1 for the whole site, plus colour bleed (Law 2)."
  - from: "Headline split left and right around the portrait ('Your ... crown')"
    to: "Hero headline split around the head, and the words relax from condensed to normal width the moment the hat lands."
  - from: "Selection box and leader lines pointing at the hat, labelled in small orange text"
    to: "Milliner's drawing layer: hairline measurements and part names that draw themselves in (Law 4). Labels take the current hat's colour, not a fixed orange."
  - from: "Product strip with hairline grid dividers"
    to: "The Hat Wall: hats hang on drawn pegs inside a hairline grid and sway gently with scroll speed."
  - from: "Giant outlined wordmark in the footer"
    to: "Giant wordmark sewn in running stitch, which the page thread finishes as you reach the end."
  - from: "Very bold condensed display type"
    to: "One variable grotesk whose width axis breathes: condensed on entry, relaxed at rest."
leave:
  - "Fixed orange as the accent colour (our accent is always the current hat's colour)"
  - "Real fashion brand logos and the brand-logo grid"
  - "Stat cards with icons (10K+, 4.9/5, 24/7)"
  - "Star ratings and invented testimonials"
  - "Flat white background and drop-shadow product cards"
  - "Generic section titles such as 'Explore Our Curated Collection'"
```
</inspiration_mapping>

<research_brief>
Phase 0 starts with research, so every decision rests on real, award-level work rather than model defaults.

Sources (use web search, web fetch, and Playwright MCP to open and screenshot live sites):
1. **Awwwards** — Sites of the Day and Honors in E-commerce, Fashion, Product, Scrolling, Typography, Animation. Seed entries to locate and open live: "Outfit" by ++hellohello (E-commerce Honors, Apr 2026), "Lacoste Ace Breaker" by Merci Michel (Product Honors), and "Waycap SPA" (a headwear maker). Also browse Awwwards Elements for scroll, colour-transition and typography patterns.
2. **Dribbble** — searches: "hat store website", "cap ecommerce", "museum website", "gallery exhibition web", "technical drawing ui", "monochrome fashion", "variable font animation". Use for composition and type only; Dribbble is static, so do not infer motion from it.
3. **Codrops (tympanus.net/codrops)** — techniques for: scroll-scrubbed image sequences on canvas, SVG line drawing on scroll, colour transitions on scroll, spring physics for hanging elements, text wrapping around shapes, variable-font animation, View Transitions.
4. **Beyond the web** — museum wall-label design, millinery pattern drafting and hat anatomy diagrams, silver-gelatin print toning, and colour from Kenyan places (murram roads, jacaranda season, Karura forest, rain skies). Collect images only for reference in /research.

What to produce:
- /research/REFERENCES.md: 8–12 references, each in the YAML shape below, with screenshots at 1440x900 and 390x844 in /research/screens/<slug>/, plus 10 scroll-step screenshots for live sites and the output of <appendix_extraction_script>.
- /research/TECHNIQUES.md: 12–18 techniques, each with a source link, how it serves a law in <creative_concept>, and its performance cost on a mid-range Android phone.
- /research/MOODBOARD.md: the inspiration mapping above, confirmed or adjusted with evidence.

```yaml
reference: https://example.com
source: awwwards | dribbble | codrops | offline
why_it_is_good: "<one sentence>"
take: [typography, colour-transition]
ignore: [layout, footer]
serves_law: [2_colour_bleed]
type: { display: "", body: "", scale_px: [], tracking: "", case: "" }
color: { bg: "", ink: "", accent: "", roles: "" }
space: { section_px: [], gutter: "", max_width: "" }
motion: { ease: "", durations_ms: [], reveals: "", pinned: "", transitions: "" }
libs_detected: []
signature: "<the one thing people remember>"
```

Rules:
- Study patterns, values and techniques. Never copy code, copy text, imagery, logos or brand assets.
- Screenshots stay in /research and never ship in /public.
- If a site blocks automated access or asks for a login, skip it and note it. Do not work around it.
- Check with a web search that "TAJI" is not an established hat or fashion brand in Kenya. If it is, propose three alternative Swahili names in DESIGN.md and wait.
</research_brief>

<design_tokens>
Starting values, computed in OKLCH with WCAG contrast checked. Phase 0 may refine them with evidence; record every change in <decisions>.

```yaml
color:
  space: "OKLCH everywhere. Gradients and transitions interpolate 'in oklch'. Register animated colours with @property (syntax '<color>') so they transition smoothly."
  paper:      { oklch: "0.885 0.004 250", hex: "#d7d9dc", role: "gallery-grey page background — not white, not cream" }
  paper_deep: { oklch: "0.835 0.005 250", hex: "#c6c9cc", role: "plinths, placards, product tiles" }
  ink:        { oklch: "0.195 0.008 260", hex: "#131519", role: "text and hairlines on paper (12.9:1)" }
  ink_soft:   { oklch: "0.43 0.008 260",  hex: "#4d5054", role: "secondary text (5.7:1 on paper)" }
  night:      { oklch: "0.175 0.010 260", hex: "#0e1115", role: "the one dark room: the Usiku (night) chapter and the footer" }
  night_ink:  { oklch: "0.93 0.004 250",  hex: "#e6e8ea", role: "text on night (15.4:1)" }
  hairline:   "ink at 18% opacity, 0.75px (1px on screens below 2x density)"
  grain:      "static SVG feTurbulence noise tile, 256px, multiply, 5% opacity, fixed over the page, pointer-events none"
  per_hat:
    derived_by: "scripts/palette.ts (see <asset_pipeline>)"
    tokens: { swatch: "the hat's dominant colour", tint: "L 0.90, C 0.035, same hue (background during colour bleed)", deep: "L 0.30, C 0.06, same hue", ink_on_tint: "L 0.20, C 0.02, same hue" }
    seeds:   # fallback values until real photos exist; all ink_on_tint contrasts are above 13:1
      murram:    { swatch: "#bd5833", tint: "#f4d7cd", deep: "#472215", ink_on_tint: "#1e130f" }
      jacaranda: { swatch: "#9c84c7", tint: "#e1d9f2", deep: "#332647", ink_on_tint: "#17141e" }
      kahawa:    { swatch: "#613f27", tint: "#f1d9c9", deep: "#44250c", ink_on_tint: "#1d140d" }
      karura:    { swatch: "#31623d", tint: "#cee5d2", deep: "#14361d", ink_on_tint: "#101911" }
      mvua:      { swatch: "#4b6d8a", tint: "#cce1f4", deep: "#0f304a", ink_on_tint: "#0e171f" }
      jua:       { swatch: "#edcc48", tint: "#e5dec5", deep: "#372d02", ink_on_tint: "#19160b" }
      usiku:     { swatch: "#1d2842", tint: "#d3def6", deep: "#1f2d4c", ink_on_tint: "#12161f" }
      bahari:    { swatch: "#118186", tint: "#c4e6e7", deep: "#003538", ink_on_tint: "#0a191a" }

type:
  display:
    family: "Mona Sans (variable; OFL; weight 200–900, width 75–125%, optical size)"
    alternative_to_evaluate: "Anybody (variable; OFL; very wide width range). Choose one in Phase 0 with a reason."
    use: "headlines, wordmark, section titles"
    behaviour: "enter at width 75% and weight 800, settle to width 100–110% and weight 700 over 1200 ms; the hero wordmark breathes between width 98% and 104% on a 6 s loop"
  placard:
    family: "an OFL text serif with an optical-size axis, chosen in Phase 0 (candidates: Newsreader, Source Serif 4, Literata)"
    use: "product names on placards, Swahili meanings, captions — the 'museum label' voice"
  ui:
    family: "Mona Sans at width 100%, weight 450–550"
    use: "navigation, buttons, forms, prices"
  labels: "Mona Sans, 11–12px, uppercase, tracking +0.08em, coloured with the current hat's deep or swatch"
  scale: "fluid clamp(); hero headline 9–15vw; section titles 5–8vw; body 16–18px; placard title 22–28px"
  measure: "body copy max 62ch"

space:
  base: "4px"
  scale_px: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256]
  section_padding: { desktop: "160–256px", mobile: "96–128px" }
grid:
  columns: { desktop: 12, mobile: 4 }
  margins: { desktop: "5vw", mobile: "20px" }
  gutter: { desktop: "24px", mobile: "12px" }
  composition: "asymmetric; a strong vertical axis carries the stitch thread; let at least 40% of each viewport stay empty"
radius: "0 everywhere (gallery edges), except the 999px circle of colour swatches"
motion:
  breath_ms: 1200          # focal reveals and colour changes
  settle_ms: 900           # colour bleed
  quick_ms: 450            # UI feedback: buttons, drawers, chips
  stagger_ms: 60
  ease_soft:  "cubic-bezier(0.22, 1, 0.36, 1)"
  ease_exit:  "cubic-bezier(0.64, 0, 0.78, 0)"
  ease_scrub: "linear, smoothed by Lenis"
  spring_sway: { stiffness: 120, damping: 14, max_angle_deg: 6 }
```
</design_tokens>

<signature_move>
**The Crowning.** In the hero, a monochrome portrait of a person with no hat fills the frame. As the visitor scrolls, a coloured hat descends from above, turning slowly through its own photographed rotation, and settles onto the head. On contact:
1. A soft "thup" plays (only if sound is on).
2. The page colour bleeds from paper grey to that hat's tint over 900 ms.
3. The split headline relaxes from condensed to normal width.
4. Hairline callouts draw out from the hat: crown, brim, stitching.

- Pinned for 220vh; the descent and rotation are scrubbed by scroll (frames 0→23 of the hat's turntable sequence mapped to 0–70% progress, landing at 70%).
- Each reload picks the next hat in a rotation (Murram first), so a returning visitor sees a different crown.
- Mobile: same move, portrait cropped to the head and shoulders, 16 frames instead of 24.
- Reduced motion: the hat is already on the head, the page is already tinted, callouts are shown, and nothing pins.
</signature_move>

<page_plan>
Sections in order. The copy is final unless research gives a strong reason to change it; record changes in <decisions>.

```yaml
- id: preloader
  purpose: "Set the tempo and hide asset loading."
  content: { wordmark: "TAJI" }
  motion: "A needle draws the wordmark in running stitch (DrawSVG along the letter paths, 1400 ms). The preloader exits when fonts and hero frames are ready: at least 1.2 s, at most 3.5 s. It never shows a percentage counter."

- id: hero_crowning
  purpose: "The signature move."
  content:
    headline_split: ["Every head", "deserves a crown."]
    sub: "Hand-finished caps and hats, made in small runs in Nairobi."
    swahili: "Vaa taji lako."
    actions: ["Shop the crowns", "Order on WhatsApp"]
  layout:
    1440: "Portrait centred, cropped from mid-chest up. Headline split left and right of the head at eye level. Sub and Swahili line lower-left in the placard serif. Actions lower-right as text links with a hairline underline that draws on hover."
    390: "Portrait fills the width. Headline stacked above the head. Actions stacked at the bottom, full width."

- id: manifesto
  purpose: "Slow the visitor down."
  content:
    text: "A hat is the first thing people notice and the last thing you put on. We cut, block and stitch ours by hand in small runs, so the one you wear is never quite the same as anyone else's."
  layout: "One paragraph across 8 columns, large text (3.2–4.4vw desktop, 7vw mobile)."
  motion: "Lines reveal as they reach the reading line. Each line enters at width 75% and relaxes to 100%, like fabric settling."

- id: anatomy
  purpose: "Craft proof, drawn like a milliner's pattern."
  content:
    title: "Anatomy of a crown"
    parts:
      - { key: crown,     label: "Crown",     text: "Six panels, cut on the bias so it sits round, not pointed." }
      - { key: eyelets,   label: "Eyelets",   text: "Hand-stitched, one per panel, so your head can breathe." }
      - { key: button,    label: "Button",    text: "Covered in the same cloth, sewn where the six panels meet." }
      - { key: brim,      label: "Brim",      text: "7 cm, pre-curved and stitched in eight rows." }
      - { key: sweatband, label: "Sweatband", text: "Soft cotton twill, taped in to keep its shape." }
      - { key: strap,     label: "Strap",     text: "Adjustable from 54 to 61 cm with a brass slide." }
  layout:
    1440: "The Murram cap in strict side view, large, on the left 7 columns. Hairline leader lines with cm measurements. Part list on the right as a placard."
    390: "Cap on top; one part at a time below it."
  motion: "Pinned for 200vh. Each part's leader line and measurement draw in (DrawSVG), the part highlights with a soft tint wash, and its text reveals. Parts in the list are buttons: focusing or hovering one highlights it on the drawing."

- id: hat_wall
  purpose: "Browse the collection like a shop wall."
  content:
    title: "The Wall"
    filter_chips: ["All", "Caps", "Buckets", "Fitted", "Visors", "Fisherman"]
  layout:
    1440: "Hairline grid, 4 columns. Each cell has a drawn peg; the hat cutout hangs from it. Placard under each: name, type, price."
    390: "2 columns."
  motion: "Hats sway on a damped spring driven by scroll velocity (spring_sway tokens). Hovering or focusing a hat makes it sway once, colourises the page (Law 2) and lifts the placard. Selecting a hat morphs its image into the product page with a View Transition."

- id: colour_rooms
  purpose: "The calm, satisfying centre of the site: four colours, four places."
  content:
    title: "Colour lives in the crown."
    rooms:
      - { hat: murram,    line: "The red earth of a Kiambu road after rain." }
      - { hat: jacaranda, line: "Nairobi in November, when the streets turn purple." }
      - { hat: karura,    line: "Forest shade at noon." }
      - { hat: mvua,      line: "The sky just before the long rains." }
  layout: "Pinned horizontal sequence of four rooms. Each room: the hat large and slowly rotating (scrubbed frames), its swatch dots, and the line in the placard serif, which wraps around the hat's silhouette using CSS shape-outside with the cutout's alpha (shape-image-threshold 0.4, shape-margin 24px)."
  motion: "The room background moves through the four tints in OKLCH as the track scrolls, so colours flow into each other rather than cutting. This is the one place the whole viewport takes on colour."

- id: worn_in_nairobi
  purpose: "Context and desire."
  content:
    title: "Worn in Nairobi"
    captions: ["Biashara Street, 9:40", "Kenyatta Avenue, after work", "Ngong Road, Saturday", "Westlands, first rain", "Uhuru Park, late light", "Kilimani, Sunday"]
  layout: "Editorial grid with varied sizes and depths. Every photo is monochrome except the hat."
  motion: "Gentle parallax depth (layers move 4–12% slower or faster than scroll). Each image reveals with a clip-path wipe the height of one breath."

- id: usiku_room
  purpose: "One night room for contrast and drama."
  content: { hat: usiku, title: "Usiku", line: "A fitted wool cap for the hours after dark." }
  layout: "The page goes to the night colour for this section only; the hat is lit from one side."
  motion: "Night fades in over one breath; the hat turns once (scrubbed); the stitch thread glows faintly in night_ink."

- id: fit_guide
  purpose: "Remove the biggest doubt when buying a hat online: size."
  content:
    title: "Find your size in thirty seconds"
    steps: ["Wrap a tape or a string around your head, just above the ears.", "Read the number in centimetres.", "Type it below."]
    sizes: { S: "54–55 cm", M: "56–57 cm", L: "58–59 cm", XL: "60–61 cm" }
  layout: "A drawn head in profile with a tape line; a single number input in cm; the recommended size appears as a large placard."
  motion: "The tape line wraps the head (DrawSVG) when the section enters. The recommendation counts up to the matching size."

- id: how_to_order
  purpose: "Make buying feel easy and local."
  content:
    title: "Three ways to get your crown"
    lanes:
      - { name: "Pay with M-PESA", text: "Add to bag, enter your number, approve the prompt on your phone." }
      - { name: "Order on WhatsApp", text: "Send us the hat and size; we confirm in minutes." }
      - { name: "Delivery", text: "Nairobi same day if you order by 2 pm (KES 300). Rest of Kenya in 1–3 days (KES 450). Free pickup at the studio." }
  layout: "Three columns on desktop, stacked on mobile, divided by hairlines; no icon cards."

- id: closing_footer
  purpose: "End on the brand."
  content:
    wordmark: "TAJI"
    newsletter: { label: "New drops, first.", placeholder: "Phone or email", button: "Notify me", success: "You're on the list." }
    links: ["Shop", "Fit guide", "WhatsApp", "Instagram", "Delivery & returns"]
    disclaimer: "TAJI is a concept store by <designer name>. Brand, products, prices and delivery terms are fictional."
  layout: "Night background. A giant wordmark across the full width, sewn in running stitch."
  motion: "The page thread arrives and finishes the last stitches of the wordmark as the visitor reaches the bottom."
```
</page_plan>

<product_page_and_commerce>
```yaml
route: "/hats/[slug]"
layout:
  1440: "Left 7 columns: turntable viewer. Right 5 columns: placard and purchase."
  390: "Turntable on top (square), placard and purchase below, sticky 'Add to bag' bar at the bottom."
turntable: "Drag or swipe to rotate through 36 frames on a canvas, with inertia (GSAP Draggable + InertiaPlugin). A 'Drawing' toggle overlays the milliner's measurements for this model."
placard:
  fields: [name, swahili_meaning, type, material, crown_height_cm, brim_cm, size_range, price, colourways]
  example: { name: "Murram", swahili_meaning: "the red earth roads of Kenya", type: "6-panel cap", material: "Cotton twill, cotton sweatband", crown_height_cm: 11, brim_cm: 7, size_range: "54–61 cm adjustable", price: "KES 2,800" }
colourways: "Swatch circles; changing colourway swaps the turntable frames with a crossfade and re-tints the page (Law 2)."
size: "S/M/L/XL chips with a 'Find my size' link that opens the fit guide in a drawer."
actions: ["Add to bag", "Pay with M-PESA", "Order on WhatsApp"]
whatsapp:
  link: "https://wa.me/<brand.whatsapp>?text=<urlencoded message>"
  message: "Hi TAJI, I'd like the {name} {type} in {colourway}, size {size}. Delivery to: "
bag: "Drawer from the right; items, sizes, colourways, quantity, subtotal; persisted in localStorage with try/catch."
checkout:
  route: "/checkout"
  steps: [contact, delivery, payment, confirmation]
  phone: "Required. Accept 07XXXXXXXX, 01XXXXXXXX, 2547…, +2547… and normalise to 2547XXXXXXXX (and 2541… for 01 numbers). Validate with zod."
  delivery_zones: "From brand config: Nairobi same-day (cut-off 14:00), rest of Kenya 1–3 days, studio pickup."
  payment_providers:
    interface: "PaymentProvider { initiate(order): Promise<{reference, status}>; verify(reference): Promise<status> }"
    mock: "Default for the demo. Shows 'Check your phone to approve KES {total}', waits 6 s, then succeeds. Clearly labelled demo."
    paystack: "Production adapter, enabled when PAYSTACK_SECRET_KEY is set. Paystack supports M-PESA STK push in Kenya through its hosted Checkout or the Charge API. Server route initiates; verify by webhook with signature check; handle duplicate webhooks idempotently. Never expose the secret key to the client."
  confirmation: "A receipt styled as a placard with the order reference, items, delivery and a 'Share on WhatsApp' button."
seo_and_sharing:
  - "Product JSON-LD (Product, Offer in KES)"
  - "Per-product Open Graph image generated with next/og: monochrome placard with the coloured hat, name and price — this is what appears in WhatsApp link previews"
  - "Clean titles and descriptions per page"
```
</product_page_and_commerce>

<content>
Products are fictional and live in /content/products.ts with a typed schema. Each product's colours are derived by scripts/palette.ts from its cutout; the seeds in <design_tokens> are fallbacks.

```yaml
products:
  - { slug: murram,    name: "Murram",    meaning: "the red earth roads of Kenya", type: "6-panel cap",     material: "Cotton twill",        price_kes: 2800, colourways: [Terracotta, Ink] }
  - { slug: jacaranda, name: "Jacaranda", meaning: "the purple trees of November", type: "Bucket hat",      material: "Washed canvas",       price_kes: 3200, colourways: [Lavender, Paper] }
  - { slug: kahawa,    name: "Kahawa",    meaning: "coffee",                       type: "Dad cap",         material: "Fine-wale corduroy",  price_kes: 2600, colourways: [Coffee, Cream] }
  - { slug: karura,    name: "Karura",    meaning: "the forest in the city",       type: "Fisherman cap",   material: "Wool blend",          price_kes: 3400, colourways: [Forest, Charcoal] }
  - { slug: mvua,      name: "Mvua",      meaning: "rain",                         type: "Bucket hat",      material: "Waxed cotton",        price_kes: 3600, colourways: [Slate blue, Olive] }
  - { slug: jua,       name: "Jua",       meaning: "sun",                          type: "Visor",           material: "Linen",               price_kes: 2200, colourways: [Sun yellow, Sand] }
  - { slug: usiku,     name: "Usiku",     meaning: "night",                        type: "Fitted cap",      material: "Wool",                price_kes: 3000, colourways: [Midnight] }
  - { slug: bahari,    name: "Bahari",    meaning: "the sea",                      type: "5-panel snapback", material: "Ripstop nylon",      price_kes: 2900, colourways: [Ocean teal, Ink] }
voice: "Short, warm, confident sentences. English first, with Swahili names and one Swahili line per page at most. No hype words, no exclamation marks."
```
</content>

<motion_spec>
```yaml
scroll:
  library: "Lenis"
  settings: { lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, syncTouch: false }
  sync: "lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)"
  why: "Slightly heavier glide on desktop for the ASMR feel; native touch momentum on phones, which already feels right there."
engines:
  css_scroll_driven: "Use native CSS scroll-driven animations (animation-timeline: view()/scroll()) for simple reveals, wipes and parallax: they run off the main thread and now work in Chrome, Safari 26 and Firefox 159. Wrap them in @supports (animation-timeline: view()) and give browsers without support the final state."
  gsap: "Use GSAP + ScrollTrigger for pinned choreography (Crowning, Anatomy, Colour Rooms, Usiku), image sequences and anything needing exact timing. Plugins allowed: ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin, DrawSVGPlugin, CustomEase."
  view_transitions: "Use same-document View Transitions (document.startViewTransition, view-transition-name) to morph a hat from the Wall into its product page. Check how the installed Next.js/React version supports them; fall back to a crossfade when the API is missing."
stitch_thread:
  build: "One SVG path absolutely positioned over the document height, computed from anchor points at each section (recomputed on resize, debounced). The stitch look comes from stroke-dasharray '7 5'; drawing progress comes from a second masking path animated with stroke-dashoffset, because the visible path's dasharray is already used for the stitch."
  behaviour: "Draws in step with scroll progress; passes through small drawn eyelets at section boundaries; finishes the footer wordmark."
colour_bleed:
  build: "@property --room-bg and --room-ink registered as <color>; the focused hat sets them; CSS transitions them over settle_ms with ease_soft. Only one source of truth: a small focus store that sections write to."
type_breathing: "Animate font-variation-settings / font-stretch on headline lines (SplitText lines). Animate only 1–3 lines at a time."
image_sequences:
  build: "Canvas renderer drawing preloaded ImageBitmaps; redraw only when the frame index changes; DPR-aware sizing; frames load progressively (every 4th frame first, then fill in)."
  frames: { hero: 24, product: 36, colour_rooms: 24, mobile_hero: 16 }
hat_sway: "A tiny custom damped-spring simulation per visible hat (no physics library), driven by Lenis velocity and hover impulses; pause when off-screen."
rules:
  - "One focal motion and at most one ambient motion on screen at any time."
  - "No element moves faster than one breath, except UI feedback (quick_ms)."
  - "No scroll snapping on the page; inertia only on the turntable drag."
  - "Pause all loops (breathing wordmark, sway) when the tab is hidden or the section is off-screen."
reduced_motion: "No pinning, scrubbing, sway, breathing or sequences. Show final states and static cutouts. Colour changes become instant or 200 ms. The stitch thread is shown already drawn."
```
</motion_spec>

<sound_spec>
Optional sound makes the ASMR literal. It is off by default and never autoplays.

```yaml
toggle: "A 'Sound' text button in the navigation; the choice persists in localStorage."
synthesis: "Generate every sound with the Web Audio API (filtered noise and simple envelopes), so there are no audio files and no licensing."
sounds:
  felt_brush: "Hover on a hat: band-passed pink noise, 120 ms, very quiet."
  thup: "Hat lands in the Crowning: low sine thump at about 90 Hz with a soft noise tail, 180 ms."
  stitch: "Very faint ticks while the thread draws, at most 6 per second."
  room_tone: "Optional low pad in the Colour Rooms, about 20 dB quieter than the hover sound."
rules: ["No sound until the visitor turns it on", "Respect the system mute and the tab being hidden", "Peak level well below the system notification volume"]
```
</sound_spec>

<asset_pipeline>
Visual consistency decides whether this looks like art or like a template. Every hat image must come from the same light, angle and treatment.

```yaml
per_product:
  cutout: "Transparent PNG/AVIF, 3/4 front view, same studio light, 2000 px master"
  turntable: "36 frames at 10° steps, transparent background, same light — WebP/AVIF at 1080 px (desktop) and 720 px (mobile)"
  side_view: "Strict side view for the Anatomy drawing (Murram only)"
  worn: "1–2 monochrome portraits with only the hat in colour"
sources_in_priority_order:
  1_client_photos: "For real clients. Write /docs/SHOOT_GUIDE.md: phone on a tripod, a lazy Susan turntable, white sweep, two diffused lights, 36 photos at 10° per hat, fixed exposure and white balance, plus the background-removal steps."
  2_ai_generated: "If fal and Blender are available (see REALISM.md tools in the designer's earlier project, or set them up after asking): generate one studio cutout per hat with consistent prompts, turn each into 3D with an image-to-3D model (hats are rigid and simple, so this works well), and render 36-frame turntables headless in Blender with one shared light rig and AgX tone mapping. Show one finished hat for approval before generating the rest."
  3_placeholders: "Until 1 or 2 exist, use simple generated placeholders that are clearly labelled, so the layout and motion can be built."
people:
  rule: "Portraits are AI-generated synthetic people, not real identifiable individuals, shown in respectful, everyday Nairobi settings, with diverse Kenyan representation. Mark them as placeholders in ASSETS.md for client launches."
  selective_colour: "Generate monochrome with the hat in colour directly, or composite: greyscale base plus the hat layer through a segmentation mask."
scripts:
  palette: "scripts/palette.ts — reads each cutout with sharp, ignores transparent pixels, clusters colours in OKLCH, picks the dominant hat colour, derives swatch/tint/deep/ink_on_tint, checks contrast is at least 4.5:1 (target 7:1) and writes them into /content/palette.generated.json."
  frames: "scripts/frames.ts — resizes and encodes turntable frames into the desktop/mobile sets and writes a manifest."
  og: "Open Graph images are generated at request time with next/og."
formats: "AVIF first, WebP fallback; explicit width/height everywhere; turntable frames 30–60 KB each."
licensing: "Record the source and licence of every asset in ASSETS.md and /public/CREDITS.md."
```
</asset_pipeline>

<white_label>
The designer will re-skin this for real clients, so all branding is configuration.

```yaml
brand_config: "/src/brand/brand.config.ts — name, wordmark text and SVG, taglines (en, sw), WhatsApp number, phone, email, socials, studio address, delivery zones and fees, currency, payment provider, achromatic tone (cool or warm grey), fonts"
products: "/content/products.ts plus photos dropped into /public/products/<slug>/; run 'npm run palette' and 'npm run frames' to regenerate colours and sequences"
pitch_flag: "NEXT_PUBLIC_PITCH_FOR='<client name>' shows a small, tasteful 'Concept for <client>' tag in the footer"
docs: "/docs/REBRAND.md — a step-by-step guide to re-skin in under an hour; /docs/SHOOT_GUIDE.md for client photography"
rule: "No brand string, colour or contact detail is hard-coded outside the config and content files."
```
</white_label>

<tech>
```yaml
framework: "Next.js (latest stable), App Router, TypeScript strict"
styling: "Tailwind CSS v4; tokens as CSS custom properties in /src/styles/tokens.css mapped into the theme; colours authored in oklch()"
motion: ["gsap (with ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin, DrawSVGPlugin, CustomEase — all free)", "@gsap/react (useGSAP)", "lenis"]
colour: "culori (OKLCH maths in scripts and the focus store)"
state: "zustand (bag and colour focus)"
validation: "zod"
images: "next/image; sharp in build scripts"
fonts: "next/font/local with display: swap; self-host Mona Sans and the placard serif; subset to Latin"
3d: "none in the browser — hats are photographic image sequences, which look more real and cost less on mobile than WebGL"
allowed_libraries: "Only the ones listed here. Ask before adding any other."
structure:
  - /src/app              # routes: /, /hats/[slug], /checkout, /fit, /lab (dev only)
  - /src/components       # sections, placard, wall, turntable, stitch, drawers
  - /src/motion           # Lenis provider, timelines per section, sway spring, colour focus store
  - /src/brand            # brand.config.ts
  - /src/commerce         # bag store, payment providers (mock, paystack), WhatsApp link builder, phone utils
  - /src/styles           # tokens.css, globals.css
  - /content              # products.ts, palette.generated.json
  - /public/products/<slug>/  # cutout, frames, worn
  - /scripts              # palette.ts, frames.ts, record.ts
  - /research /docs /screenshots
versions: "Write the exact installed versions into README.md."
```
</tech>

<performance_budget>
Kenyan mobile data is metered and many phones are mid-range, so performance is part of the design.

```yaml
lighthouse_mobile: { performance: ">= 90", accessibility: ">= 95", best_practices: ">= 95", seo: ">= 95" }
home_initial:
  js_gzip: "<= 180 KB"
  transfer_before_interaction: "<= 2.5 MB"
  lcp: "< 2.5 s (Lighthouse mobile, slow 4G profile)"
  cls: "< 0.05"
  inp: "< 200 ms"
frame_rate: "55+ fps while scrolling the Crowning and Colour Rooms with DevTools 4x CPU throttle; no long tasks over 50 ms during scroll"
data_saver: "When Save-Data is on or prefers-reduced-data matches: load 8-frame sequences, skip the Worn-in-Nairobi parallax and sound, and keep everything else"
```
</performance_budget>

<avoid>
Defaults to steer away from. If a chosen reference deliberately uses one, it is allowed — record it in <decisions>.
- Pure white (#fff) or pure black (#000) surfaces; cream or off-white as the base
- Any saturated colour that does not come from a hat
- A fixed brand accent colour (orange or otherwise)
- Italic accent words inside headlines
- Numbered section labels like "01 / 02 / 03"; monospace eyebrow labels
- Pill-shaped buttons; drop-shadow cards; glassmorphism; gradients other than hat tints
- Inter, Roboto, Arial, Space Grotesk, Instrument Serif, Playfair Display or system fonts for display
- A centred hero with headline, two buttons and a product image
- Three equal feature cards with icons; stat cards (10K+, 4.9/5); star ratings; testimonial carousels
- Real fashion brand names or logos anywhere
- Custom cursor circles, magnetic buttons, infinite marquees, 0–100 percentage preloaders
- A fade-up on every element as the only motion; scroll snapping
- Lorem ipsum; invented reviews, follower counts or press mentions
</avoid>

<decisions>
Made on the designer's behalf; change any of them by editing this block.
- Demo brand TAJI ("crown"), subject to the Phase 0 name check.
- Concept "Colour lives in the crown" with the five laws.
- Gallery-grey base (#d7d9dc) instead of white, so hats glow and monochrome photography sits naturally.
- No WebGL: hats are image sequences (photographed or rendered) for realism and mobile performance.
- Mona Sans as the display face for its width axis, with Anybody evaluated as an alternative in Phase 0.
- Payments: mock provider for the demo; Paystack adapter for real clients (M-PESA STK push in Kenya).
- WhatsApp ordering on every product, because that is how many Kenyan customers buy.
- Sound is optional, synthesised and off by default.
- Prices in KES; all products, prices and delivery terms fictional and disclosed in the footer.
- Add here any reference conflicts resolved in Phase 0 (which reference owns typography, colour, layout, hero motion, text motion, wall interaction, commerce UX).
- 2026-11-25, designer: **English only.** No Swahili names, meanings or lines anywhere (this overrides the Swahili parts of <context>, <page_plan>, <content> and law 5). Products and palette seeds use English names (Clay, Jacaranda, Coffee, Forest, Rain, Sun, Midnight, Ocean); the placard's meaning line becomes the colour; "Vaa taji lako." is removed; the Usiku room is the Midnight room. The shop is renamed **Brim & Crown** (name check in DESIGN.md); TAJI, the Swahili wordmark and its tagline go.
- 2026-11-25, designer: **A shop, not a maker.** The site sells different hats from different makers. Copy that says we make the hats changes (see DESIGN.md "Copy changes"). The demo shows AI-generated hats made from one consistent prompt template (docs/HAT_PROMPTS.md), one sample approved before the rest; no 36-frame turntables in the demo (see DESIGN.md decision 17).
</decisions>

<process>
Keep PLAN.md (sections, components, motion inventory) and progress.md (checklist per phase) current, and commit at the end of each section with a clear message. Start every new session with: "Read BRIEF.md, PLAN.md, progress.md and the git log, then continue."

**Phase 0 — Research and direction (no UI code)**
1. Study every image in /research/inspiration/ and confirm or adjust <inspiration_mapping>.
2. Do the research in <research_brief> and write REFERENCES.md, TECHNIQUES.md and MOODBOARD.md.
3. Assign one reference as owner of each dimension: typography, colour behaviour, layout, hero motion, text motion, wall interaction, commerce UX. Never average two references.
4. Write DESIGN.md: final tokens with values and a source or reason for each; font choice with licence; the five laws restated with any refinements.
5. Write PLAN.md and ASSETS.md (every asset, source, licence, status).
6. Build one static, unanimated style tile at /lab/tile showing paper, ink, type scale, a placard, a hairline callout, the stitch, and two hat tints side by side. Screenshot it.
7. **STOP.** Summarise the direction in under 200 words, show the style tile, name the three strongest references, and wait for approval.

**Phase 1 — Foundation and the Crowning**
1. Scaffold with the stack in <tech>. Set up brand config, tokens, fonts, grain, Lenis + ScrollTrigger sync, the colour-focus store and @property colours.
2. Build the palette and frames scripts and run them on the placeholder or real assets.
3. Build the preloader, the stitch thread (first two sections) and the Crowning to final quality.
4. After each section, run the dev server and use Playwright MCP to screenshot at 1440x900 and 390x844 at five scroll positions. Compare with DESIGN.md and the references, fix differences, then tick it off.

**Phase 2 — All sections and the shop, static**
Build every section in <page_plan>, the product page, bag, checkout with the mock provider, the WhatsApp links and the fit guide, with final copy and layout and only basic motion. Screenshot and compare as in Phase 1.

**Phase 3 — Motion and sound pass**
Implement <motion_spec> and <sound_spec> everywhere. For each section, scroll in 10 steps with screenshots and check the rules: one focal motion, one tempo, no jolts, colours always interpolating.

**Phase 4 — Assets**
Replace placeholders using <asset_pipeline> (client photos, or AI-generated after one approved sample hat). Re-run the palette and frames scripts and re-check every tint's contrast.

**Phase 5 — Polish, performance, launch readiness**
1. Meet <performance_budget> and accessibility criteria; fix failures.
2. Reduced-motion and data-saver versions.
3. SEO, JSON-LD and Open Graph images; test a product link preview.
4. White-label docs (REBRAND.md, SHOOT_GUIDE.md) and the pitch flag.
5. Paystack adapter behind its environment variable, with webhook verification (test keys only, if the designer provides them).
6. Recording mode for Instagram: `?record=1&format=reel` (1080x1920) or `&format=feed` (1080x1350) runs a fixed, repeatable auto-scroll with lenis.scrollTo (hold 2 s, Crowning 7 s, Manifesto 3 s, Anatomy 6 s, Wall 4 s, Colour Rooms 8 s, Worn 3 s, Usiku 3 s, Footer 3 s) and hides dev overlays; `npm run record -- --format=reel` captures it with Playwright into /recordings.
7. Final screenshots of every section and page at 1440x900 and 390x844 in /screenshots.

Only build what this brief asks for. Delete temporary scripts when done. If something here is infeasible or contradicts itself, say so and propose an alternative instead of working around it. If progress.md still has open items when you would stop, continue with them, or say what is blocking each one.
</process>

<acceptance_criteria>
**Phase 0**
- REFERENCES.md has 8–12 entries in the YAML shape; at least 5 are live award-level sites with extraction output and scroll screenshots.
- TECHNIQUES.md has 12–18 techniques, each tied to a law, with a source and a performance note.
- DESIGN.md gives every token a value and a source or reason; the fonts are OFL or otherwise free for commercial use and not on the avoid list.
- The style tile exists and the name check is recorded.

**Phases 1–3**
- No saturated colour appears anywhere except hats and their derived tints (check screenshots against Law 1).
- Colour bleed always interpolates: no frame shows a hard cut between two tints.
- The Crowning scrubs forwards and backwards smoothly, the hat lands exactly on the head at 1440 and 390, and the headline never overlaps the face.
- The stitch thread is continuous from the hero to the footer and finishes the wordmark.
- Hat sway settles within 1.5 s and never exceeds 6°.
- Every section matches its copy in <page_plan>, unless a change is recorded in <decisions>.
- Shop: a hat can be opened, rotated, sized, added to the bag, and paid with the mock M-PESA flow; the bag survives a reload; the WhatsApp link opens with the correct prefilled message; Kenyan phone formats normalise correctly (unit tests for 07…, 01…, 254…, +254…).

**Phases 4–5**
- <performance_budget> is met on the production build; numbers recorded in README.md.
- Text contrast at least 4.5:1 for every tint and the night room; everything works by keyboard with visible focus rings in the current hat's deep colour; drawers trap focus and close on Escape; images have meaningful alt text.
- prefers-reduced-motion and Save-Data versions behave as specified.
- Re-skinning test: changing brand.config.ts and one product photo updates name, contacts, colours and frames with no other code edits.
- A product URL shows the generated Open Graph image in a link-preview check.
- Nothing from <avoid> appears, unless recorded in <decisions>. The concept disclaimer is in the footer.
</acceptance_criteria>

<deliverables>
The repository with README.md (run commands, versions, performance numbers, how to record); BRIEF.md (this file), DESIGN.md, PLAN.md, progress.md, ASSETS.md; /research (references, techniques, moodboard, screenshots); /docs/REBRAND.md and /docs/SHOOT_GUIDE.md; /screenshots; /recordings if recorded.
</deliverables>

<appendix_extraction_script>
Run this in each live reference page (via Playwright `evaluate`). It returns fonts, type styles, CSS variables, colours, spacing, radii, CSS transitions, max widths, detected libraries and section heights.

```js
(() => {
  const bump = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  const top = (m, n = 12) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  const fonts = new Map(), type = new Map(), colors = new Map(), bgs = new Map(),
        space = new Map(), radii = new Map(), motion = new Map(), widths = new Map();
  for (const el of [...document.querySelectorAll('body *')].slice(0, 4000)) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el);
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      bump(fonts, cs.fontFamily.split(',')[0].replace(/["']/g, '').trim());
      bump(type, `${el.tagName.toLowerCase()} | ${cs.fontSize}/${cs.lineHeight} | w${cs.fontWeight} | ls ${cs.letterSpacing} | ${cs.textTransform}`);
      bump(colors, cs.color);
    }
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bump(bgs, cs.backgroundColor);
    for (const p of ['paddingTop', 'paddingBottom', 'paddingLeft', 'marginTop', 'marginBottom', 'rowGap', 'columnGap']) {
      const v = cs[p];
      if (v && v !== '0px' && v !== 'normal') bump(space, v);
    }
    if (cs.borderRadius !== '0px') bump(radii, cs.borderRadius);
    if (cs.transitionDuration !== '0s') bump(motion, `${cs.transitionProperty} ${cs.transitionDuration} ${cs.transitionTimingFunction}`);
    if (cs.maxWidth !== 'none') bump(widths, cs.maxWidth);
  }
  const cssVars = {};
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        if (rule.selectorText === ':root' || rule.selectorText === 'html') {
          for (const p of rule.style) if (p.startsWith('--')) cssVars[p] = rule.style.getPropertyValue(p).trim();
        }
      }
    } catch (e) { /* cross-origin stylesheet, skip */ }
  }
  const libs = {
    gsap: !!window.gsap,
    scrollTrigger: !!window.ScrollTrigger,
    lenis: !!window.lenis || document.documentElement.classList.contains('lenis'),
    locomotive: !!document.querySelector('[data-scroll-container],[data-scroll]'),
    three: !!window.THREE,
    canvases: document.querySelectorAll('canvas').length,
    framer: !!document.querySelector('[data-framer-name],[data-framer-component-type]'),
    webflow: !!document.documentElement.getAttribute('data-wf-site'),
    scripts: [...document.scripts].map(s => s.src)
      .filter(s => /gsap|lenis|three|barba|swup|swiper|locomotive|framer|webflow|unicorn|spline|lottie|ogl|pixi/i.test(s))
  };
  const sections = [...document.querySelectorAll('section, main > *')].slice(0, 25).map(s => ({
    tag: s.tagName.toLowerCase(),
    cls: String(s.className || '').slice(0, 40),
    height: Math.round(s.getBoundingClientRect().height)
  }));
  return {
    viewport: `${innerWidth}x${innerHeight}`, cssVars,
    fonts: top(fonts, 6), typeStyles: top(type, 20), textColors: top(colors, 8), backgrounds: top(bgs, 8),
    spacing: top(space, 16), radii: top(radii, 6), transitions: top(motion, 8), maxWidths: top(widths, 5),
    libs, sections
  };
})()
```

CSS transitions only reveal CSS-driven motion. GSAP, Lenis and canvas motion has to be read from the scroll-step screenshots.
</appendix_extraction_script>
