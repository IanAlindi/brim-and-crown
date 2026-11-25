# REFERENCES — Phase 0

Twelve references: seven live sites (five with verified Awwwards recognition), three Dribbble shots, two offline sources.
Every live site has `desktop-1440x900.jpg`, `mobile-390x844.jpg`, ten scroll steps (`scroll-01…10.jpg`, all at 1440×900), the
output of `<appendix_extraction_script>` at both widths (`extraction-1440.json`, `extraction-390.json`) and `meta.json`
(final URL, document height, scrollY per step, notes) in `/research/screens/<slug>/`.

`source` uses the brief's values plus `live` for two sites found outside them (Mona Sans, Apple). They are not counted
among the five award-level sites: Outfit, Lando Norris, DICH™, Aristide Benoist and Max Mara.

## How the captures were made

- Playwright MCP is not available in this session, so captures used headless Chrome 131 driven over the Chrome DevTools
  Protocol from a throwaway Node script (no packages installed). Scroll steps are real mouse-wheel events, so Lenis and
  ScrollTrigger respond as they would to a person. Each step waits 1.7 s before the shot.
- Mobile shots emulate a 390×844 viewport at 2× density (the files are 780×1688 px), with touch and an Android user agent.
- Consent banners: the script only ever clicks the most privacy-preserving option ("reject", "only necessary",
  "continue without accepting"). On Max Mara it clicked "Continue without accepting"; no other site showed a banner.
- Motion bursts (a frame every 100–600 ms while something moves) are in `motion-*` folders for Outfit, Lando Norris and Max Mara.
  CSS transitions come from the extraction; GSAP, Lenis and canvas motion are read from the stills and bursts.

## Skipped or limited, and why

| Source | What happened | Action |
|---|---|---|
| awwwards.com (every page) | Returns `403 Forbidden` to automated browsing | Skipped per brief. Award facts below come from search-engine listings of Awwwards pages. |
| Waycap SPA (seed) | `waycap.it` is a parked GoDaddy domain; `waycap.com` redirects to an unrelated coffee-capsule shop | Skipped: the awarded site no longer exists. |
| Lacoste Ace Breaker (seed) | Listed by Lacoste as a members-only game | Skipped: needs a login. |
| Cornwall Museum & Art Gallery | `ERR_HTTP2_PROTOCOL_ERROR` for headless Chrome only | Skipped: blocks automated access. |
| Max Mara editorial page | Plain brand editorial, not the awarded work | Replaced by the awarded Jacket Circle game. |
| Max Mara Jacket Circle game | Single-screen game; intro does not advance for an automated click | Intro and extraction only; scroll steps are identical frames. |
| Aristide Benoist | Virtual WebGL scroller (`scrollY` stays 0) | Steps still show the page moving; frame 1 is its 0–100 counter preloader. |
| DICH™ Fashion | Opens behind a "Discover" sound gate | Clicked the gate once (`gate-1440x900.jpg`), then captured normally. |
| Pinterest (requested 25 Nov) | Search shows a login wall to automated browsing; pins are other people's photos with no reuse licence | Style reference only, and only if the designer signs in in the browser pane. Never a source of shop images. |
| Lando Norris, phone | Shows a "please rotate your device" screen at 390×844 | Recorded as a warning: never gate phones. |

Extra captures not counted as references: `/research/screens/lenis/` (technique source for TECHNIQUES.md) and
`/research/screens/_dribbble-search/` (grids for all seven Dribbble searches in the brief, with `index.json` of shot links).
The hat-store and cap-ecommerce grids are useful mostly as evidence of what to avoid: almost every result is a white page,
an orange or red accent, stat cards and a centred hero.

---

## 1. Outfit — ++hellohello

```yaml
reference: https://outfit.hellohello.is/
source: awwwards            # E-commerce Honors Apr 2026; Site of the Day May 2026; Developer Award
why_it_is_good: "A shop where one colour on a grey ground does all the branding, laid on a strict four-column grid that leaves whole cells empty."
take: [layout, commerce-ux, wall-interaction, placard-row]
ignore: [fixed red accent, custom cursor circle "VIEW MORE", pun product names, red text at 3.2:1]
serves_law: [1_achromatic_world, 2_colour_bleed, 5_gallery_placard]
type: { display: "self-hosted neo-grotesk (family name hidden by next/font), giant wordmark ~300px", body: "same family 18/20", scale_px: [11, 14, 16, 18, 24, 60, 300], tracking: "-0.025em at 24–60px (-0.6px, -1.5px); normal below", case: "uppercase only for 11px category labels" }
color: { bg: "#ede4dd (oklch 0.924 0.014 61)", ink: "#ff0001", accent: "#ff0001 (same as ink)", roles: "photo plinth #d2cac3 sits one step darker than paper (ΔL 0.08); on hover a tile floods with the accent and swaps to a worn shot" }
space: { section_px: [64, 136], gutter: "24px", max_width: "none; 24px page margin" }
motion: { ease: "cubic-bezier(0.19,1,0.22,1) reveals; cubic-bezier(0.4,0,0.2,1) UI; token --ease-out-strong = cubic-bezier(.22,1,.36,1)", durations_ms: [200, 400, 500, 2000], reveals: "opacity + transform over 2000 ms, expo-out", pinned: "none", transitions: "hover floods the tile with colour and swaps the image (motion-card-hover/)" }
libs_detected: [lenis, next.js, google-tag-manager]
signature: "A thick rule under a giant wordmark, then placards: name and price on one line, a dot and an 11px category under it."
```

Screens: [desktop](screens/outfit-hellohello/desktop-1440x900.jpg) · [mobile](screens/outfit-hellohello/mobile-390x844.jpg) · [hover burst](screens/outfit-hellohello/motion-card-hover/f03.jpg) · [footer](screens/outfit-hellohello/scroll-10.jpg)

## 2. Lando Norris — OFF+BRAND

```yaml
reference: https://landonorris.com/
source: awwwards            # Site of the Day 17 Nov 2025, score 8.18
why_it_is_good: "A greyscale portrait receives its headwear in colour, the site's only accent is the helmet's colour, and one easing curve runs every transition."
take: [colour-behaviour, hero-composition, line-that-draws-on-scroll, one-curve-tempo, contour-hairlines-across-sections]
ignore: [WebGL smear, serif and sans words mixed inside one headline, lime as a permanent brand accent, rotate-your-phone gate, marquee headline]
serves_law: [1_achromatic_world, 2_colour_bleed, 3_one_breath, 4_milliners_hand]
type: { display: "Mona Sans Variable w800 uppercase; second voice Brier (high-contrast serif)", body: "Mona Sans 14/20", scale_px: [8, 13, 17, 25, 32, 64, 140], tracking: "normal; -0.01em at 17px", case: "uppercase labels and headlines" }
color: { bg: "#f4f4ed light → #282c20 dark chapter → sage chapter", ink: "#111112 on light (17.1:1); #f4f4ed on dark", accent: "#d2ff00, taken from the helmet", roles: "dark chapter is the helmet's hue (oklch 0.285 0.022 123 vs lime 0.935 0.226 122): the same derivation as Brim & Crown's per-hat 'deep'; photos are toned grey-green" }
space: { section_px: [50, 80, 160], gutter: "20px (1.25rem)", max_width: "none" }
motion: { ease: "cubic-bezier(0.65,0.05,0,1) on every transition", durations_ms: [750], reveals: "clip-path + transform on images, one curve", pinned: "hero; signature section", transitions: "chapter background changes; a lime signature draws itself over a grey portrait with scroll" }
libs_detected: [lenis, webflow, webgl (21 canvases)]
signature: "The helmet lands on a grey face, and the headline splits left and right around the head."
```

Screens: [hero](screens/lando-norris/desktop-1440x900.jpg) · [split headline + drawn signature](screens/lando-norris/motion-chapter-change/f01.jpg) · [editorial scatter](screens/lando-norris/scroll-03.jpg) · [phone gate](screens/lando-norris/mobile-390x844.jpg)

## 3. Mona Sans & Hubot Sans — GitHub

```yaml
reference: https://github.com/mona-sans
source: live                # type microsite; Awwwards status not verified (listing blocked)
why_it_is_good: "The typeface's own site uses the width axis as expression: the same word condensed and wide, glyphs stretching under the cursor."
take: [typography, width-axis-as-motion, hairline-glyph-grid, turnaround-drawing]
ignore: [navy night theme, 3D mascot, gradient glows, Hubot Sans]
serves_law: [3_one_breath, 4_milliners_hand]
type: { display: "Mona Sans VF, wdth 75–125, wght 200–900", body: "Mona Sans 16/24 w500", scale_px: [14, 16, 48, 130], tracking: "-0.03em at 48px w200", case: "uppercase only for 14px eyebrows" }
color: { bg: "#0d1117", ink: "#f0f6fc", accent: "#b3b3ff", roles: "dark product chrome" }
space: { section_px: [128], gutter: "12px / 24px", max_width: "1548px" }
motion: { ease: "ease-out for glyphs; cubic-bezier(0.16,1,0.3,1) reveals", durations_ms: [125, 200, 300, 600], reveals: "opacity + transform 600 ms", pinned: "none", transitions: "font-weight + font-stretch 125 ms per glyph on hover (168 glyphs)" }
libs_detected: [none detected by globals]
signature: "Letters that stretch and thicken under the cursor, and a character set drawn in hairline cells."
```

Screens: [hero](screens/mona-sans/desktop-1440x900.jpg) · [glyph grid + turnaround](screens/mona-sans/scroll-02.jpg)

## 4. AirPods Pro — Apple

```yaml
reference: https://www.apple.com/airpods-pro/
source: live                # not an Awwwards entry: the industry benchmark for scroll-scrubbed product sequences
why_it_is_good: "The standard for a pinned product sequence scrubbed by scroll that plays forwards and backwards without a jolt."
take: [hero-motion]
ignore: [white and blue palette, pill buttons, iridescent effects, system font]
serves_law: [3_one_breath]
type: { display: "SF Pro Display (system, not usable here)", body: "SF Pro Text 17/25", scale_px: [12, 17, 24, 48, 80], tracking: "-0.022em at 17px", case: "sentence" }
color: { bg: "#ffffff / #f5f5f7", ink: "#1d1d1f", accent: "#0071e3", roles: "UI recedes; product carries the colour" }
space: { section_px: [900, 1226, 2500, 3006], gutter: "n/a", max_width: "1260px / 1024px" }
motion: { ease: "linear to scroll for sequences; cubic-bezier(0.4,0,0.6,1) UI colour", durations_ms: [180, 240, 320], reveals: "opacity + transform 240–320 ms", pinned: "one section 17,834 px tall (~20 viewports of scrub)", transitions: "frame index mapped to scroll progress" }
libs_detected: [custom]
signature: "The product turns and assembles exactly as fast as you scroll."
```

Screens: [scrub frame](screens/apple-airpods-pro/scroll-01.jpg) · [mobile](screens/apple-airpods-pro/mobile-390x844.jpg)

## 5. DICH™ Fashion — BL/S®

```yaml
reference: https://dich-fashion.webflow.io/
source: awwwards            # Site of the Day (7.44); Webby 2026 Best UI; Codrops case study
why_it_is_good: "Each chapter repaints the whole viewport in a new soft tint, and the type is annotated with tiny callouts like a spec sheet."
take: [colour-rooms, tick-ended-dimension-rules, sound-toggle-in-corner]
ignore: [terminal and mono labels, numbered ".003" labels, 3D rocks, gradient rings, frame chrome, Space Grotesk]
serves_law: [2_colour_bleed, 4_milliners_hand]
type: { display: "NB Architekt 142–285px uppercase", body: "Space Grotesk 14 w300 (on our avoid list)", scale_px: [10, 11, 14, 36, 71, 142, 285], tracking: "-0.05em at 71px", case: "uppercase display" }
color: { bg: "#070707 frame; rooms #ffdfc4 peach → lavender", ink: "#070707", accent: "#ffebb0", roles: "the room tint changes per chapter around one object" }
space: { section_px: [60, 283], gutter: "dotted grid", max_width: "none" }
motion: { ease: "cubic-bezier(0.16,1,0.3,1); cubic-bezier(0.2,1,0.3,1)", durations_ms: [300, 750, 1000], reveals: "transform + opacity 750 ms", pinned: "3D object chapters", transitions: "background 1000 ms between rooms" }
libs_detected: [gsap, scrolltrigger, lenis, three, webflow, swiper]
signature: "The room changes colour around a single object while hairline annotations tick along the edges."
```

Screens: [gate](screens/dich-fashion/gate-1440x900.jpg) · [peach room](screens/dich-fashion/scroll-02.jpg) · [lavender room](screens/dich-fashion/scroll-06.jpg)

## 6. Aristide Benoist — portfolio

```yaml
reference: https://aristidebenoist.com/
source: awwwards            # 36 Sites of the Day; Site of the Month; Independent of the Year 2019 and 2023
why_it_is_good: "Shows how calm toned photography and almost no interface chrome let the work be the only thing that moves."
take: [toned-photography, restraint, per-item-colour-transitions]
ignore: [0–100 counter preloader (avoid list), virtual WebGL scroll, custom display font]
serves_law: [1_achromatic_world, 3_one_breath]
type: { display: "jws (custom condensed) 337px, -0.024em", body: "TNY 10–12px", scale_px: [6, 10, 12, 16, 257, 337], tracking: "-0.024em display; +0.02em small", case: "uppercase small labels" }
color: { bg: "#1e1e1e", ink: "#bac4b8", accent: "per project", roles: "68 elements transition background over 500 ms: each project brings its own colour (inferred from extraction)" }
space: { section_px: [30], gutter: "30px", max_width: "none" }
motion: { ease: "cubic-bezier(0.25,0.46,0.45,0.94)", durations_ms: [500], reveals: "a row of greyscale strips", pinned: "whole page is a virtual scroller", transitions: "background + colour 500 ms" }
libs_detected: [custom webgl (2 canvases)]
signature: "A row of narrow greyscale strips that open into projects."
```

Screens: [counter preloader](screens/aristide-benoist/desktop-1440x900.jpg) · [strips](screens/aristide-benoist/scroll-04.jpg)

## 7. The Max Mara Jacket Circle — Adoratorio Studio

```yaml
reference: https://thejacketcirclegame.maxmara.com/
source: awwwards            # Site of the Day 16 Apr 2026; Developer Award
why_it_is_good: "One garment, one room: the whole viewport is a single tint and every word is a deeper shade of the same hue."
take: [ink-on-tint-same-hue, serif-label-voice, quiet-sound-invitation]
ignore: [italic headline line (avoid list), ink contrast 2.9:1, game mechanics]
serves_law: [2_colour_bleed, 5_gallery_placard]
type: { display: "Libre Baskerville 88px, roman + italic", body: "Libre Baskerville 22.5/33.75", scale_px: [13.5, 15, 22.5, 88.5], tracking: "normal", case: "uppercase product name" }
color: { bg: "#d45054 (oklch 0.609 0.167 22)", ink: "#68142b (oklch 0.346 0.117 10), 2.94:1", accent: "none", roles: "ink is the room's hue, darker; Brim & Crown keeps the idea at 13:1" }
space: { section_px: [45], gutter: "22.5px", max_width: "none" }
motion: { ease: "cubic-bezier(0.215,0.61,0.355,1)", durations_ms: [500, 750], reveals: "transform + opacity 750 ms; filter 500 ms", pinned: "n/a (single-screen game)", transitions: "n/a" }
libs_detected: [canvas (1)]
signature: "A full-bleed colour room with tonal ink and one quiet line inviting you to turn sound on."
```

Screens: [intro](screens/maxmara-jacket-circle-game/desktop-1440x900.jpg) · [mobile](screens/maxmara-jacket-circle-game/mobile-390x844.jpg)

## 8. Trendora — Dribbble (the designer's inspiration)

```yaml
reference: https://dribbble.com/shots/27767338-Hat-E-Commerce-Landing-Page-TRENDORA
source: dribbble            # Sahil Dobariya for Heloxone Design Studio
why_it_is_good: "Sets the brief's starting image: a black-and-white face in a coloured cap, with the headline split around the head."
take: [hero-composition, callout-line-as-baseline, hairline-product-strip, outlined-footer-wordmark, underlined-newsletter-field]
ignore: [orange accent, brand-logo grid, stat cards, testimonials and stars, white page, drop-shadow cards, generic section titles, design-tool corner handles]
serves_law: [1_achromatic_world, 4_milliners_hand]
type: { display: "heavy condensed grotesk (Anton-like) ~90px at 1024 mock width", body: "neo-grotesk 11–14px", scale_px: [9, 11, 14, 36, 90], tracking: "tight", case: "uppercase manifesto" }
color: { bg: "~#f6f6f6", ink: "#111111", accent: "#ff5a1f orange", roles: "orange used for labels, buttons and the cap" }
space: { section_px: "n/a (static mock)", gutter: "n/a", max_width: "n/a" }
motion: { ease: "n/a", durations_ms: [], reveals: "n/a — Dribbble is static", pinned: "n/a", transitions: "n/a" }
libs_detected: []
signature: "'Your | crown' split around a grey face wearing an orange cap."
```

Screens: [shot page](screens/dribbble-trendora/desktop-1440x900.jpg) · originals in [/research/inspiration](inspiration/)

## 9. Loco Architects — Emura (Dribbble)

```yaml
reference: https://dribbble.com/shots/27873857-Loco-Architect-Landing-Page
source: dribbble            # Dimas Rahmat for Emura
why_it_is_good: "Draws real dimension lines with measurements over a photograph and runs ruler ticks down the page margins."
take: [dimension-lines-over-photo, measurement-callouts, ruler-tick-margins]
ignore: [monospace labels, cream background, brand-logo strip, isometric icons, numbered margin ticks]
serves_law: [4_milliners_hand]
type: { display: "light grotesk caps ~26px", body: "grotesk 11px", scale_px: [8, 11, 26], tracking: "normal", case: "uppercase headline" }
color: { bg: "cream (avoid)", ink: "dark brown", accent: "orange", roles: "linework in a mid-brown hairline" }
space: { section_px: "n/a (static)", gutter: "n/a", max_width: "n/a" }
motion: { ease: "n/a", durations_ms: [], reveals: "n/a — static", pinned: "n/a", transitions: "n/a" }
libs_detected: []
signature: "'65 ft 7.4 in' dimension lines laid over a building photo."
```

Screens: [shot page](screens/dribbble-loco-architect/desktop-1440x900.jpg)

## 10. Atelier Meridien — Phenomenon Studio (Dribbble)

```yaml
reference: https://dribbble.com/shots/27306724-Museum-Website-Design-Atelier-Meridian
source: dribbble
why_it_is_good: "A gallery site that is mostly wall: a small ring of room photographs around a tiny name, everything else left empty."
take: [emptiness, small-objects-at-gallery-scale, salon-hang]
ignore: [white walls, gallery interiors as imagery, ring carousel]
serves_law: [1_achromatic_world, 5_gallery_placard]
type: { display: "tight grotesk ~22px", body: "8px caption", scale_px: [8, 22], tracking: "-0.03em", case: "uppercase name" }
color: { bg: "white", ink: "black", accent: "the red artworks in the photos", roles: "the only colour is inside the art" }
space: { section_px: "n/a (static)", gutter: "n/a", max_width: "n/a" }
motion: { ease: "n/a", durations_ms: [], reveals: "n/a — static", pinned: "n/a", transitions: "n/a" }
libs_detected: []
signature: "More than 60% of the frame is empty wall."
```

Screens: [shot page](screens/dribbble-atelier-meridian/desktop-1440x900.jpg)

## 11. Gallery Text at the V&A: a ten-point guide — offline

```yaml
reference: https://www.vam.ac.uk/blog/museum-life/getting-it-write
source: offline             # V&A guide, first written 2007, revised 2013 and 2018
why_it_is_good: "The museum standard for wall labels: write for someone standing in front of the object, short, active, as you would speak."
take: [placard-voice, label-hierarchy, brevity]
ignore: [long interpretation panels]
serves_law: [5_gallery_placard]
type: { display: "n/a", body: "n/a", scale_px: [], tracking: "n/a", case: "n/a" }
color: { bg: "n/a", ink: "n/a", accent: "n/a", roles: "n/a" }
space: { section_px: [], gutter: "n/a", max_width: "n/a" }
motion: { ease: "n/a", durations_ms: [], reveals: "n/a", pinned: "n/a", transitions: "n/a" }
libs_detected: []
signature: "\"Visitors have come to look at objects, not to read books on the wall.\" (V&A guide, quoted in an AAM review)"
```

Also read: [2018 guide PDF (Gardens Trust copy)](https://thegardenstrust.org/wp-content/uploads/2020/09/VA_Gallery-Text-Writing-Guidelines_online_Web.pdf), [Australian Museum, Writing text and labels](https://australian.museum/writing-text-and-labels).

## 12. Cap anatomy — offline

```yaml
reference: https://www.qualitylogoproducts.com/blog/parts-of-a-hat/
source: offline
why_it_is_good: "Plain names and jobs for every part of a cap: crown, panels, eyelets, button, brim, undervisor, sweatband, closure."
take: [part-vocabulary, eyelet-size, panel-count]
ignore: [promotional-product framing]
serves_law: [4_milliners_hand]
type: { display: "n/a", body: "n/a", scale_px: [], tracking: "n/a", case: "n/a" }
color: { bg: "n/a", ink: "n/a", accent: "n/a", roles: "n/a" }
space: { section_px: [], gutter: "n/a", max_width: "n/a" }
motion: { ease: "n/a", durations_ms: [], reveals: "n/a", pinned: "n/a", transitions: "n/a" }
libs_detected: []
signature: "Six panels, one eyelet per panel (about 3 mm), a covered button where they meet."
```

Related: Kenya Bureau of Standards draft [DKS 3012:2024 Cap and hat specification](https://kebs.org/wp-content/uploads/2024/07/DKS-3012_2024-CAP-AND-HAT-SPECIFICATION.pdf)
(a PDF; not opened in Phase 0. Check its part names and sizing before the Anatomy copy is final). Also
[Browning headwear anatomy](https://www.browning.com/news/tech-terms/headwear-anatomy.html).

---

## Owners (one per dimension, never averaged)

| Dimension | Owner | What it decides | Supporting evidence (loses on conflict) |
|---|---|---|---|
| Typography | **Mona Sans microsite** | One variable grotesk; width axis as the expressive move; hairline type grids | Lando Norris also runs on Mona Sans Variable with one serif voice |
| Colour behaviour | **Lando Norris** | Accent comes from the headwear; rooms change by chapter; photos toned so the headwear is loudest; dark rooms are the headwear's hue | DICH (viewport-wide tints), Max Mara (same-hue ink) |
| Layout | **Outfit** | Strict 4-col grid, 24px margin and gutter, empty cells, thick rule + info row, placard rows | Atelier Meridien (emptiness), Lando (editorial scatter for Worn in Nairobi) |
| Hero motion | **Apple AirPods Pro** | Long pinned section, frame sequence scrubbed linearly by scroll, reversible | Lando (what lands on the head and where the headline sits) |
| Text motion | **Lando Norris** | Headline lines split around the subject; reveals on one curve; nothing faster than the curve | Mona Sans (width axis as the thing that moves) |
| Wall interaction | **Outfit** | Hover/focus floods the tile with the product's colour and swaps cutout → worn; placard lifts | Loco (drawn pegs/rules) |
| Commerce UX | **Outfit** | Bag as text "Bag (0)" in the nav, name + price on one line, quiet checkout | Kenyan specifics (M-PESA, WhatsApp) come from the brief, not a reference |
