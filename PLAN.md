# PLAN — Brim & Crown

Sections, components and the motion inventory. Read with BRIEF.md (what) and DESIGN.md (tokens and decisions).

## Routes

| Route | Purpose | Phase |
|---|---|---|
| `/` | The gallery: all sections below | 1–3 |
| `/hats/[slug]` | Product page: turntable + placard + purchase | 2 |
| `/checkout` | Contact → delivery → payment (mock M-PESA) → confirmation | 2 |
| `/fit` | Fit guide on its own page (also opens as a drawer) | 2 |
| `/lab/tile` | Style tile (static HTML in Phase 0 at `/lab/tile/index.html`; route in Phase 1) | 0–1 |
| `/lab/*` | Dev-only test pages (sequence player, bleed tester), excluded from production | 1 |

## Home sections

| # | id | Content (final copy in BRIEF) | Layout 1440 | Layout 390 |
|---|---|---|---|---|
| 0 | preloader | "BRIM & CROWN" stitched | centred wordmark on paper | same |
| 1 | hero_crowning | split headline, sub, 2 text links | portrait centred; "Every / head" left, "deserves / a crown." right on the brim baseline; sub lower-left; links lower-right | headline stacked above head; links stacked full width |
| 2 | manifesto | one paragraph | 8 of 12 columns, starting col 3 | 4 columns |
| 3 | anatomy | 6 parts | side-view Clay on cols 1–7, placard list cols 9–12 | cap on top, one part at a time |
| 4 | hat_wall | 8 hats, 6 filter chips | 4-col hairline grid with pegs | 2 columns |
| 5 | colour_rooms | 4 rooms | pinned horizontal track, 4 × 100vw | same, shorter pin |
| 6 | worn_in_nairobi | 6 captioned photos | editorial scatter, ≥40% empty | single column, alternating offsets |
| 7 | night_room | Midnight | night room, hat lit from one side | same |
| 8 | fit_guide | 3 steps + cm input | drawn head profile left, input + result placard right | stacked |
| 9 | how_to_order | 3 lanes | 3 columns with hairlines, no icons | stacked |
| 10 | closing_footer | wordmark, newsletter, links, disclaimer | night; links in hairline cells; stitched wordmark full width | stacked |

## Components

**Brand & shell:** `BrandProvider` (reads `brand.config.ts`), `Nav` (wordmark, Shop, Fit, Sound, Bag (n)), `Grain`,
`StitchThread` (per-section segments + anchor registry), `SkipLink`, `Footer`.

**Placard family:** `Placard` (name, colour, type, material, measurements, price, swatches), `PlacardCompact` (Wall),
`PlacardReceipt` (confirmation), `SwatchDot`.

**Drawing family:** `Callout` (leader line + tick ends + label + measurement), `DimensionLine`, `PartList` (Anatomy
buttons), `HeadProfile` (fit guide), `Peg`.

**Hats:** `HatCutout` (next/image, AVIF/WebP), `SequenceCanvas` (ImageBitmap renderer, progressive load, DPR cap),
`Turntable` (Draggable + Inertia, 36 frames, Drawing toggle), `HangingHat` (spring sway).

**Sections:** `Preloader`, `HeroCrowning`, `Manifesto`, `Anatomy`, `HatWall`, `FilterChips`, `ColourRooms`, `WornGrid`,
`NightRoom`, `FitGuide` (+ `FitDrawer`), `HowToOrder`.

**Commerce:** `BagDrawer` (focus trap, Escape), `AddToBag`, `SizeChips`, `ColourwayPicker`, `WhatsAppLink`
(message builder), `CheckoutSteps`, `PhoneField` (zod: 07/01/254/+254 → 2547…/2541…), `DeliveryZones`,
`MpesaMockFlow`, `ShareOnWhatsApp`.

**Stores (zustand):** `useFocus` (current hat → L/C/H targets for room, ink, deep), `useBag` (localStorage with
try/catch), `useMotionPrefs` (reduced motion, Save-Data, sound on/off).

**Commerce lib:** `PaymentProvider` interface, `MockProvider`, `PaystackProvider` (server route + webhook, Phase 5),
`phone.ts`, `whatsapp.ts`, `money.ts` (KES formatting).

**Sound:** `SoundEngine` (one AudioContext after opt-in; felt_brush, thup, stitch ticks, room_tone).

**Scripts:** `palette.ts`, `frames.ts`, `record.ts`.

## Motion inventory

One focal motion and at most one ambient motion on screen at any time.

**Shop model (DESIGN decision 17):** the demo's hats are AI-generated single views, so every "SequenceCanvas"
below runs as one cutout moved and tilted by scroll, and the product page's turntable is a 2–4 photo viewer. The
sequence path stays in the code for clients who shoot turntables.

| Section | Focal motion | Ambient (≤1) | Engine | Timing | Reduced motion | Save-Data |
|---|---|---|---|---|---|---|
| Preloader | needle draws "BRIM & CROWN" in running stitch | — | DrawSVG | 1400ms; exit 1.2–3.5s | wordmark shown drawn; exit at load | same |
| Crowning | hat descends + turns (frames 0→23 over 0–70%), lands at 70% | wordmark breath (paused while pinned) | ScrollTrigger pin 220vh + SequenceCanvas | scrub; on land: bleed 900ms, headline relax 1200ms, callouts draw 1200ms + 60ms stagger, thup | hat on head, room tinted, callouts shown, no pin | 8 frames |
| Manifesto | lines relax 75→100% as they cross the reading line | stitch draws | SplitText + ScrollTrigger | 1200ms per line, ≤3 lines at once | final text | same |
| Anatomy | part n: leader + measurement draw, part washes with tint, text reveals | — | ScrollTrigger pin 200vh + DrawSVG | 1200ms per part | all parts drawn; list still interactive | same |
| Hat Wall | hovered/focused hat sways once, room bleeds, placard lifts | scroll-velocity sway on visible hats | spring + CSS bleed | sway ≤6°, settles ~0.6s; bleed 900ms; lift 450ms | no sway; bleed 200ms | same |
| Wall → product | cutout morphs into turntable | — | View Transition (crossfade fallback) | 900ms | instant | same |
| Colour Rooms | track moves; room colour flows through 4 tints | hat turntable scrub | ScrollTrigger pin + SequenceCanvas | scrub | 4 static rooms stacked, each tinted | 8 frames |
| Worn in Nairobi | one clip-path wipe at a time | parallax 4–12% | CSS scroll-driven (`@supports`) | 1200ms wipe | images shown, no parallax | no parallax |
| Midnight | night fades in; hat turns once | stitch glows in night_ink | ScrollTrigger + SequenceCanvas | 1200ms fade; scrub | night shown, still hat | 8 frames |
| Fit guide | tape wraps the head; result counts to size | — | DrawSVG | 1200ms; count 450ms | tape shown; result instant | same |
| How to order | lanes reveal one by one | stitch draws | CSS scroll-driven | 1200ms, 60ms stagger | shown | same |
| Footer | thread finishes the wordmark's last stitches | — | DrawSVG tied to scroll end | scrub | wordmark complete | same |
| Product page | drag-rotate with inertia | — | Draggable + Inertia | user-driven | arrow buttons step 10° | 18 frames |
| Bag / drawers | slide in | — | CSS | 450ms quick | 200ms fade | same |

## Build order

- **Phase 1:** scaffold (Next.js, TS strict, Tailwind v4, tokens.css, fonts), brand config, grain, Lenis + ScrollTrigger,
  focus store with L/C/H properties, palette + frames scripts on placeholders, Preloader, StitchThread (sections 1–2),
  HeroCrowning to final quality, `/lab/tile` route. Screenshots at 1440 and 390, 5 positions each.
- **Phase 2:** every section static with final copy, product page, bag, checkout (mock), WhatsApp, fit guide.
- **Phase 3:** motion and sound pass, 10-step scroll checks per section.
- **Phase 4:** real or generated assets (one sample hat for approval first), re-run palette and frames, re-check contrast.
- **Phase 5:** performance, accessibility, reduced motion, Save-Data, SEO/OG, white-label docs, Paystack, recording mode,
  final screenshots.
