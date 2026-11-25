# DESIGN — Brim & Crown

Phase 0 output. Every token has a value and a source or reason. Changes against BRIEF.md are listed at the end under
**Decisions** and need your approval with the rest of Phase 0.

## Shop name

**Brim & Crown** (designer, 25 Nov 2026: English only; it replaces TAJI, which is Swahili for "crown"). It is a shop
that sells different hats from different makers, not a hat brand of its own. Check: two web searches ("Brim & Crown"
hats shop; "Brim and Crown" hat store Kenya Nairobi) found no shop or brand by that name. The closest is a hat shop
called Brim in Dayton, Ohio, USA. Before a real launch under this name, run a trademark search with the Kenya
Industrial Property Institute (KIPI). For the record, TAJI's earlier check: two web searches ("Taji" hats/caps brand Kenya; "Taji" fashion brand Nairobi) found no hat, cap or fashion
brand by that name in Kenya. Closest names: Tai Designs Africa (occasion wear) and House of Tahzi (lifestyle). Neither is
close enough to confuse. Before any real client launch under this name, run a trademark search with the Kenya Industrial
Property Institute (KIPI); the demo brand is fictional and says so in the footer.

## Direction in one paragraph

A grey gallery shop that holds still while hats from different makers arrive in colour. Type is one variable grotesk (Mona Sans) that enters
condensed and settles, plus one museum-label serif (Newsreader) for placards. Every drawn thing is a hairline in the
focused hat's deep colour: measurements, part names, a running stitch that sews the page together. The room borrows the
hat's tint, slowly, through OKLCH, then gives it back. One tempo for everything.

## Reference owners

Full entries in [research/REFERENCES.md](research/REFERENCES.md).

| Dimension | Owner |
|---|---|
| Typography | Mona Sans microsite (GitHub) |
| Colour behaviour | Lando Norris (OFF+BRAND, Awwwards SOTD Nov 2025) |
| Layout | Outfit (++hellohello, Awwwards E-commerce Honors Apr 2026) |
| Hero motion | Apple AirPods Pro (scroll-scrubbed sequence) |
| Text motion | Lando Norris |
| Wall interaction | Outfit |
| Commerce UX | Outfit |

The three strongest: **Lando Norris** (a grey portrait whose headwear brings the only colour; the site's accent and its
dark chapter are the helmet's own hue), **Outfit** (a grey-ground shop with one colour, empty grid cells, placard-like
product rows, tile flooding on hover), **Mona Sans microsite** (the width axis used as expression, by the typeface's makers).

## The five laws, restated with Phase 0 refinements

1. **Achromatic world.** UI, type, backgrounds and photos of people and places stay below chroma 0.01 in OKLCH. Photos are
   toned like neutral silver-gelatin prints: no selenium purple-brown, no sepia, because either would add hue.
   *Refinement:* paper may borrow the focused hat's **hue** at its own chroma (0.004) to start a bleed. That is still
   achromatic and invisible, and it stops bleeds sweeping through unrelated hues.
2. **Colour bleed.** Focus (in view, hover, keyboard focus, selected) moves the room from paper to the hat's tint over
   900 ms on `ease_soft`, through OKLCH, and back when focus leaves. Text becomes `ink_on_tint`, secondary text
   `soft_on_tint`, every drawn line and label `deep`. *Refinement:* the swatch colour never draws text or lines; it only
   fills swatch dots (with an ink hairline ring) and lives in the hat itself. Swatches measure 1.2–3.5:1 on their own tints.
3. **One breath.** Focal reveals and colour 1200 / 900 ms, UI 450 ms, one curve family. One focal motion plus at most one
   ambient. Evidence: Lando Norris runs every transition on one curve; Outfit's strongest ease-out token is the same curve
   as our `ease_soft`.
4. **Milliner's hand.** Drawing-office conventions, not design-tool ones: dimension lines with end ticks, measurements in
   cm with a thin space ("7 cm"), part names in small caps. *Refinement:* the stitch thread is built as one SVG per
   section, joined at shared anchors (one continuous line to the eye, far cheaper to paint on Android). The brim's
   measurement line is the hero headline's baseline.
5. **Gallery placard.** Name (serif), colour (serif, soft), then type · material · measurements (UI), then price
   (UI, tabular figures). V&A rule: short, active, written for someone looking at the object.

## Tokens

### Colour: the achromatic room

All values computed from OKLCH and checked (script in Phase 0 scratch; Phase 1 moves it into `scripts/palette.ts`).

| Token | OKLCH | Hex | Role | Contrast / source |
|---|---|---|---|---|
| `paper` | 0.885 0.004 250 | #d7d9dc | page | Brief; verified. Gallery grey; Outfit's plinth sits at L 0.843, Lando's paper at 0.965. |
| `paper_deep` | 0.835 0.005 250 | #c6c9cc | plinths, placards, tiles | Brief; ΔL 0.05 below paper, like Outfit's photo plinth (ΔL 0.08). |
| `ink` | 0.195 0.008 260 | #131519 | text, functional lines | 12.9:1 on paper, 11.0:1 on paper_deep |
| `ink_soft` | 0.43 0.008 260 | #4d5054 | secondary text | 5.7:1 on paper, 4.9:1 on paper_deep (keep ≥14px on plinths) |
| `night` | 0.175 0.010 260 | #0e1115 | Midnight room, footer | Brief |
| `night_ink` | 0.93 0.004 250 | #e6e8ea | text on night | 15.4:1 |
| `night_soft` | 0.72 0.006 250 | #a2a5a8 | secondary text on night | **new**; 7.7:1 |
| `hairline` | ink @ 18% | ≈#b4b6b8 on paper | grid rules, dividers | Decorative only (1.4:1). Lines that carry information use `ink` or `deep` at 100%. |
| `grain` | — | — | 256px noise tile, 5% | Brief; blend mode under test (Decisions #6) |

### Colour: per hat (derived by `scripts/palette.ts`, seeds until photos exist)

| Token | Rule | Use |
|---|---|---|
| `swatch` | dominant hat colour | swatch dots only |
| `tint` | L 0.90, C 0.035, hat hue | room background during bleed |
| `deep` | L 0.30, C 0.06, hat hue | labels, leader lines, stitch, focus rings, active chips |
| `ink_on_tint` | L 0.20, C 0.02, hat hue | text during bleed |
| `soft_on_tint` | L 0.43, C 0.02, hat hue | **new**: secondary text during bleed |

Seed check (all from the brief's hex, verified): `ink_on_tint` on `tint` 13.3–13.6:1; `deep` on `tint` 10.0–10.2:1;
`deep` on `paper` 9.4–9.8:1; `soft_on_tint` on `tint` 6.0–6.1:1. Swatch on its own tint: Sun 1.2, Jacaranda 2.4,
Clay 3.4, Ocean 3.5, Rain 4.1, Forest 5.4, Coffee 6.9, Midnight 10.8. That is why swatches never carry text.

| Seed | swatch | tint | deep | ink_on_tint | soft_on_tint |
|---|---|---|---|---|---|
| clay | #bd5833 | #f4d7cd | #472215 | #1e130f | #5a4c48 |
| jacaranda | #9c84c7 | #e1d9f2 | #332647 | #17141e | #514d59 |
| coffee | #613f27 | #f1d9c9 | #44250c | #1d140d | #594d45 |
| forest | #31623d | #cee5d2 | #14361d | #101911 | #48534a |
| rain | #4b6d8a | #cce1f4 | #0f304a | #0e171f | #47515a |
| sun | #edcc48 | #e5dec5 | #372d02 | #19160b | #535044 |
| midnight | #1d2842 | #d3def6 | #1f2d4c | #12161f | #4b505b |
| ocean | #118186 | #c4e6e7 | #003538 | #0a191a | #435354 |

### Colour: how the bleed is built

```css
@property --room-l { syntax: '<number>'; inherits: true; initial-value: 0.885; }
@property --room-c { syntax: '<number>'; inherits: true; initial-value: 0.004; }
@property --room-h { syntax: '<number>'; inherits: true; initial-value: 250; }
html {
  background: oklch(var(--room-l) var(--room-c) var(--room-h));
  transition: --room-l 900ms var(--ease-soft), --room-c 900ms var(--ease-soft), --room-h 900ms var(--ease-soft);
}
```

Paper → hat: set `--room-h` to the hat hue with no transition, then transition L and C. Hat → hat: the focus store picks
the target hue within ±180° of the current one. Hat → paper: transition L and C, then reset H to 250. Ink and deep use
the same three-number pattern. Measured path, paper → Clay → Jacaranda:
`#dbd8d7 → #e8d8d2 → #f4d7cd → #f1d5e1 → #e1d9f2` (soft pinks in between, nothing muddy).

### Type

| Role | Family | Settings | Size |
|---|---|---|---|
| Display (hero, section titles, wordmark) | **Mona Sans** variable | enter `wdth 75, wght 800`; rest `wdth 104, wght 700`; wordmark breathes 98–104% | hero `clamp(3rem, 1.95rem + 5.05vw, 7rem)` (51px at 390, 104px at 1440); titles `clamp(2rem, 1.2rem + 4.5vw, 5.5rem)` |
| Manifesto | Mona Sans | `wdth 100, wght 560`, line-height 1.08, tracking −0.015em | `clamp(1.6rem, 1.1rem + 2.38vw, 3.6rem)` (27px at 390, 52px at 1440) |
| Placard | **Newsreader** variable | `opsz` auto (matches size), wght 420 name / 380 colour | name `clamp(1.375rem, 1.2rem + 0.4vw, 1.75rem)` (22–28px); caption 14px |
| UI | Mona Sans | `wdth 100`, wght 450–550, tabular figures for prices | 15px nav/buttons, 16–18px body (`clamp(1rem, 0.95rem + 0.2vw, 1.125rem)`) |
| Labels | Mona Sans | uppercase, +0.08em, wght 560, colour `deep` (or `ink` on paper with no focus) | 11px mobile, 12px desktop |
| Measure | — | body ≤ 62ch | — |

Line-heights: display 0.9, titles 0.95, manifesto 1.08, body 1.5, placard 1.25. Tracking: display −0.02em at rest,
0 at entry (width does the work).

**Why Mona Sans over Anybody.** Both are OFL with a width axis; Google Fonts serves Mona Sans at wdth 75–125 / wght 200–900
and Anybody at wdth 50–150 / wght 100–900 (checked). Anybody's extra range is the problem: a 50→100 relax is a lurch,
not a breath, and Anybody's quirky mid-widths read as "display font" in buttons and prices. Mona Sans carries display
*and* UI in one family (the brief wants UI in it too), is neutral enough to let the hats be loud, and is proven at this
job in the reference set: Lando Norris is set in Mona Sans Variable, and GitHub's own microsite animates its width.
Licence: SIL Open Font License 1.1 ([github/mona-sans](https://github.com/github/mona-sans)).

**Why Newsreader for placards.** Candidates were Newsreader (opsz 6–72), Source Serif 4 (opsz 8–60) and Literata (opsz 7–72).
Newsreader's optical sizes change the most between 14px captions and 28px names, which is what makes a label feel printed
rather than typed; it is slightly condensed, so placards stay narrow beside a cutout; and its text sizes stay sturdy on
low-density Android screens. Source Serif 4 is cooler and more "catalogue"; Literata is bookish and rounder. Licence: SIL
Open Font License 1.1 (Production Type, on Google Fonts). Neither font is on the avoid list.

### Space, grid, radius

| Token | Value | Source / reason |
|---|---|---|
| base | 4px | Brief; Outfit's most-used steps are 4 / 8 / 12 / 24 / 32 / 64 |
| scale | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256 | Brief |
| section padding | desktop 160–256px, mobile 96–128px | Brief |
| columns | 12 desktop / 4 mobile | Brief |
| margins | 5vw desktop (72px at 1440) / 20px mobile | Brief |
| gutter | 24px desktop / 12px mobile | Brief; Outfit uses 24px |
| empty space | ≥ 40% of each viewport | Brief; Atelier Meridien keeps more than 60% wall |
| vertical axis | the stitch thread runs at column 3 on desktop, 20px from the left edge on mobile | carries Law 4 without crossing faces or products |
| radius | 0 everywhere; 999px for swatch dots only | Brief |
| shadows | none | Brief / avoid list |

### Motion

| Token | Value | Source / reason |
|---|---|---|
| `breath` | 1200ms | Brief; focal reveals, colour rooms, type relax |
| `settle` | 900ms | Brief; colour bleed |
| `quick` | 450ms | Brief; UI feedback |
| `stagger` | 60ms | Brief |
| `ease_soft` | cubic-bezier(0.22, 1, 0.36, 1) | Brief; identical to Outfit's `--ease-out-strong` |
| `ease_exit` | cubic-bezier(0.64, 0, 0.78, 0) | Brief |
| `ease_scrub` | linear, smoothed by Lenis (lerp 0.085) | Brief |
| `spring_sway` | stiffness 120, damping 14, max 6° | Brief; damping ratio ≈ 0.64, settles to within 2% in about 0.6 s (limit is 1.5 s) |

## Decisions (Phase 0, for your approval)

1. **Labels and drawn lines use `deep`, never `swatch`.** Swatches fall to 1.2:1 (Sun) on their own tint. Brief said "deep or swatch".
2. **New tokens `soft_on_tint` and `night_soft`** so secondary text keeps 6:1 or more in coloured and night rooms.
3. **The bleed animates L, C and H as three registered numbers**, not one `<color>`. A registered `<color>` interpolates in
   Oklab, which contradicts the brief's "interpolated in OKLCH". Paper borrows the hat's hue at C 0.004 before a bleed.
4. **Stitch thread built per section**, joined at anchors, instead of one document-height SVG (Android paint cost).
5. **Hero headline is `clamp(3rem, 1.95rem + 5.05vw, 7rem)` (about 7.2vw at 1440), not 9–15vw.** At 1440 each side of the
   head has about 460px. "deserves a crown." at 9vw would need about 1,100px. The split runs over two lines a side:
   "Every / head" on the left, "deserves / a crown." on the right, on the brim's baseline. 9–15vw only fits one-word
   halves like Trendora's "Your | crown". On phones the stacked headline stays at about 13vw, inside the brief's range.
   Shown in the style tile's fit test.
6. **Grain blend mode under test.** Brief says multiply; a fixed full-screen blend layer re-composites every scroll frame.
   Phase 1 compares multiply against plain 5% opacity in DevTools and keeps the cheaper one if nobody can tell them apart.
7. **Image-sequence memory budget:** decode frames at canvas size, DPR capped at 1.5 on phones (about 22 MB for 16 frames).
   Full-size 24 × 1080² frames would be about 112 MB decoded.
8. **Width animation only on whole lines** of display type, with `contain: layout`; never per character on phones.
9. **Trendora's selection box becomes a drawing-office dimension line with end ticks**; no corner handles anywhere.
10. **The style tile is a static HTML file at `/lab/tile/index.html`** with fonts from Google Fonts, because Phase 0 is
    "no UI code" and Next.js isn't scaffolded until Phase 1. Phase 1 ports it to the `/lab/tile` route with self-hosted fonts.
11. **Self-hosting fonts in Phase 1 means downloading the font files** (Mona Sans from github/mona-sans or Google Fonts,
    Newsreader from Google Fonts). I'll ask before that download.
12. **Research tooling:** Playwright MCP isn't available here, so captures used headless Chrome over the DevTools
    protocol (same outputs the brief asks for). Phase 1 screenshots will use the same approach unless you add Playwright.
13. **Copy:** no changes.
14. **Reference conflicts resolved:** typography → Mona Sans microsite; colour behaviour → Lando Norris; layout → Outfit;
    hero motion → Apple AirPods Pro; text motion → Lando Norris; wall interaction → Outfit; commerce UX → Outfit.
15. **English only** (designer, 25 Nov 2026). No Swahili names, meanings or lines. Palette seeds and products use English
    names: Clay, Jacaranda, Coffee, Forest, Rain, Sun, Midnight, Ocean. "Vaa taji lako." is removed. The placard's
    "Swahili meaning" line becomes the colour. The Usiku room becomes the Midnight room. The shop is renamed Brim & Crown.
16. **A shop, not a maker** (designer, 25 Nov 2026). The site sells different hats from different makers. Copy that says
    "we make" changes (below). Real makers' names and logos stay off the site (avoid list).
17. **AI-generated hats** for the demo (designer, 25 Nov 2026), all from one prompt template so every hat shares the
    same light, angle and background ([docs/HAT_PROMPTS.md](docs/HAT_PROMPTS.md)). One sample hat is approved before the
    rest are made. Free stock was tried first and dropped: few clean shots, many logos, mixed light. Brand and retailer
    photos are never used. Real clients use their own or their suppliers' photos. Consequence: generated hats are single
    views, so the demo has no 36-frame turntables. The Crowning uses one cutout descending with a scroll-driven tilt,
    and the product page shows 2–4 photos with the Drawing overlay. Turntables return when a client shoots them
    (SHOOT_GUIDE.md). This also cuts the hero's memory cost on phones to one image.

## Copy changes (proposed, for a shop)

| Where | Brief copy | Proposed |
|---|---|---|
| Hero sub | Hand-finished caps and hats, made in small runs in Nairobi. | Caps and hats, picked one at a time and delivered across Kenya. |
| Hero Swahili line | Vaa taji lako. | *(removed)* |
| Manifesto | …We cut, block and stitch ours by hand in small runs, so the one you wear is never quite the same as anyone else's. | A hat is the first thing people notice and the last thing you put on. We pick every hat on this wall ourselves, for its cloth, its shape and the way it sits. |
| Anatomy · crown | Six panels, cut on the bias so it sits round, not pointed. | Usually six panels, sewn so the cap sits round, not pointed. |
| Anatomy · eyelets | Hand-stitched, one per panel, so your head can breathe. | Small vents, one per panel, so your head can breathe. |
| Anatomy · button | Covered in the same cloth, sewn where the six panels meet. | Covered in the same cloth, where the panels meet. |
| Anatomy · brim | 7 cm, pre-curved and stitched in eight rows. | Flat or pre-curved. Every placard gives its depth in cm. |
| Anatomy · sweatband | Soft cotton twill, taped in to keep its shape. | The soft band inside that keeps the shape and takes the sweat. |
| Anatomy · strap | Adjustable from 54 to 61 cm with a brass slide. | Adjustable at the back. Every placard lists the size range. |
| Midnight room | Usiku · A fitted wool cap for the hours after dark. | Midnight · A deep navy cap for the hours after dark. (Final line follows the hat we pick.) |
| Delivery lane | …Free pickup at the studio. | …Free pickup at the shop. |
| Footer disclaimer | TAJI is a concept store by &lt;designer name&gt;. Brand, products, prices and delivery terms are fictional. | Brim & Crown is a concept shop by &lt;designer name&gt;. Hats are AI-generated examples; prices and delivery terms are fictional. |
| Product names | Murram, Kahawa… (one invented name per hat) | Plain descriptive names ("Six-panel cap", "Bucket hat"); the colour name sits on the placard's second line. |

## Decisions made during the build (25 Nov 2026)

18. **Fonts via `next/font/google`**, which downloads the OFL files at build time and serves them from the site's own
    domain (no requests to Google at runtime). Replaces decision 11's manual download.
19. **The hero is one image, not a 24-frame sequence:** the hat descends with a scroll-scrubbed 3D turn (GSAP) and lands
    on a head found automatically by `scripts/frames.ts`. Per-hat `fit` values in `content/products.ts` fine-tune it.
20. **Hero headline size** settled at `clamp(3rem, 6.6vw, 7rem)` beside the head (95 px at 1440).
21. **Callouts and drawings use uniformly scaled SVG strokes.** `vector-effect: non-scaling-stroke` combined with
    `pathLength` dashes renders broken in Chrome.
22. **Performance trade-off recorded:** the JS budget is over by 30–60 KB (see README); not refactored without the
    designer's say.
23. **The hero lands a real worn cap (replaces 19, after the designer's review: "it should feel like he's actually
    wearing the hat").** A product cut-out pasted on a head never sits right: wrong angle, no head inside it, no brim
    shadow. Now each crowning cap has a photo of the same man wearing it (`assets-src/portrait/worn/`), aligned to the
    hatless portrait by neck and shoulders, and a segmentation mask of the cap (`worn-mask/`). `scripts/frames.ts`
    cuts the cap out of the worn photo with that mask; that exact cut-out is what falls, and it lands on the cap's box
    in the worn photo (measured within 0.3 px at 1440 and 390). On contact the worn photo fades in underneath, the
    cut-out steps aside once it is fully in (identical pixels, so the swap is invisible), then the hatless photo goes
    so his loose hair doesn't ghost around the cap. Law 1 holds: only the masked cap pixels keep colour. The stencil
    snapback left the rotation (it has no worn photo); the per-hat `fit` values are no longer used by the hero.
