# progress

Designer instruction, 25 Nov 2026: "Keep all 8, now just continue until you finish, we will review after."
Phases 1–5 were built in one run without stops. Review items are at the bottom.

## Phase 0 — Research and direction
- [x] Inspiration studied; mapping confirmed/adjusted → research/MOODBOARD.md
- [x] 12 references (5 award-level live sites with extraction + scroll screenshots) → research/REFERENCES.md
- [x] 18 techniques → research/TECHNIQUES.md; owners per dimension; DESIGN.md, PLAN.md, ASSETS.md; style tile
- [x] Designer changes: English only; a shop of different makers' hats; renamed **Brim & Crown**; AI-generated hats

## Phase 1 — Foundation and the Crowning
- [x] Next.js 16 + TypeScript strict + Tailwind 4; tokens in OKLCH (`src/styles/tokens.css`); brand config
- [x] Fonts self-hosted with next/font (Mona Sans with width axis, Newsreader with optical size)
- [x] Grain (static tile, no blend mode), Lenis + ScrollTrigger on one ticker, colour-focus store with registered L/C/H
- [x] `scripts/frames.ts` (images, OG PNGs, head detection) and `scripts/palette.ts` (OKLCH palette + contrast checks)
- [x] Preloader (stitched wordmark, 1.2–3.5 s, once per session), stitch thread per section
- [x] The Crowning: pinned 220vh, hat descends and turns, lands at 70%, room bleeds, headline relaxes, callouts draw; rotation per reload
- [x] Screenshots 1440/390 → screenshots/phase-1
- [x] Designer review: "the hat wasn't placed naturally". Rebuilt the landing with photos of the same man wearing each
      cap and a mask of each cap; the falling cap is cut from that photo and lands within 0.3 px of it, then hands
      over to the photo (DESIGN.md decision 23) → screenshots/hero-fit

## Phase 2 — All sections and the shop
- [x] Manifesto, Anatomy (pinned, six parts), The Wall (pegs, filters), Colour Rooms (pinned horizontal, shape-outside),
      Worn in Nairobi, Midnight room, Fit guide, Three ways to order, Footer (newsletter, stitched wordmark, disclaimer)
- [x] Product pages `/hats/[slug]` (10): placard, sizes, Find my size drawer, Drawing overlay, front/side/worn views,
      Add to bag, Pay with M-PESA, Order on WhatsApp, sticky bar on phones, JSON-LD
- [x] Bag drawer (focus trap, Escape, persisted with try/catch), checkout (contact → delivery → payment → receipt),
      mock M-PESA provider, Share on WhatsApp
- [x] Shop flow verified in Chrome: size required, bag survives reload, phone normalised, mock pay → receipt (KES 3,900)
- [x] Screenshots → screenshots/phase-2

## Phase 3 — Motion and sound
- [x] One tempo (1200/900/450 ms, ease_soft); hat sway spring (settles ~0.6 s, ≤ 6°); colour bleed via OKLCH numbers
- [x] Manifesto line reveals (width 75% → 100%), clip-path wipes + parallax via CSS scroll-driven animations
- [x] Same-document View Transition from the Wall to product pages (falls back to plain navigation)
  - fixed after a live run: clicking a hat crashed the page because Colour Rooms pinned its `<section>` (a direct child
    of `<main>`), so React couldn't remove it; it now pins an inner div. The transition also waited on
    requestAnimationFrame, which Chrome pauses during a transition; it now polls with a timer.
- [x] Hero on short screens (≤ 880 px tall): smaller portrait so the upper callouts clear the nav
- [x] Sound: Web Audio felt brush, thup, stitch ticks; off by default; persisted; muted when hidden
- [x] Reduced motion: no pins, hat already on, room tinted, callouts shown → screenshots/phase-3
- [ ] Room tone pad in Colour Rooms (optional in the brief): not built

## Phase 4 — Assets
- [x] 10 hats, 1 side view, hero portrait, 6 Worn in Nairobi photos generated with Magnific (GPT 2.6); logged in ASSETS.md
- [x] Palette re-derived from the real images; every pair ≥ 4.5:1 (ink 13.3–13.6:1)
- [ ] Turntables (36 frames): not possible from single AI images; the product page shows front/side/worn views instead

## Phase 5 — Polish, performance, launch readiness
- [x] Measured (CDP, Lighthouse-mobile conditions): LCP ≤ 2.4 s, CLS ≤ 0.005, transfer ≤ 0.93 MB → README
- [ ] **JS budget (≤ 180 KB) not met:** 210–240 KB; main thread busy 0.9–1.4 s on a throttled phone (plan in README)
- [ ] **Lighthouse not run:** the call was blocked by session permissions; run `npx lighthouse http://localhost:3000`
- [x] Save-Data: no parallax, no sound; reduced motion as above
- [x] SEO: titles, descriptions, sitemap, robots, Product and Store JSON-LD; OG placard per hat (`/hats/<slug>/opengraph-image`)
- [x] Live demo on Vercel: https://brim-and-crown.vercel.app (noindex until `NEXT_PUBLIC_SITE_URL` is set); phone check → screenshots/live
- [x] Home link preview: the hero's resting frame as a card (`src/app/opengraph-image.tsx`, `shareHat`); every preview
      card is served as JPEG, ~50 KB instead of ~350 KB PNG, under WhatsApp's reported ~300 KB limit
- [x] Designer review 2: hero hat showed under the nav at the start on phones and short laptops (now starts fully
      above the screen at any size); fit guide head redrawn as a real profile; footer credits Ian Fredrick Alindi
      → screenshots/hero-start, screenshots/fix-head
- [x] Code on GitHub (private `IanAlindi/brim-and-crown`); Vercel is connected to it, so a push to `main` redeploys the
      live site and other branches get private preview links (README, "Live demo and deploys")
- [ ] Link-preview check in WhatsApp itself: share the link in a chat to confirm (tags and images verified live)
- [x] White-label docs: docs/REBRAND.md, docs/SHOOT_GUIDE.md; pitch flag `NEXT_PUBLIC_PITCH_FOR`
- [x] Paystack adapter behind `PAYSTACK_SECRET_KEY` with signature-checked, duplicate-safe webhook (untested: no keys)
- [x] Recording mode `?record=1&format=reel|feed` + `npm run record` (frame sequence; ~4 fps headless, see README)
- [x] Unit tests: 18 passing (Kenyan phone formats, WhatsApp links)
- [x] Final screenshots → screenshots/final

## For the designer's review
1. The whole site: `npm run build`, then `npm run start` (one per line in PowerShell); `/?reduced` for reduced motion.
2. JS weight and main-thread time (README, Performance) — decide whether to do the server-component refactor.
3. Hero copy and product names/prices are placeholders I wrote (DESIGN.md, "Copy changes").
4. Magnific's commercial-use terms for the generated images before any client launch.
5. Paystack needs test keys to verify end to end.
