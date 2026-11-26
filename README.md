# Brim & Crown

A hat shop built as a quiet grey gallery where the only colour belongs to the hats. A sellable template for any
headwear client: re-skin it in under an hour ([docs/REBRAND.md](docs/REBRAND.md)). The style itself, written as a
build prompt for any kind of website, is in the prompt library:
[The Quiet Gallery](https://github.com/IanAlindi/prompts/tree/main/website-styles/quiet-gallery).

The demo shop is fictional: hats, people and street photos are AI-generated (Magnific, GPT 2.6); prices, contacts and
delivery terms are made up, and the footer says so.

## Run it

Run these in the `brim-and-crown` folder.
One command per line: Windows PowerShell 5.1 does not accept `&&`.

```bash
npm install
npm run dev            # http://localhost:3000, live reload
npm run build          # production build
npm run start          # serves the build at http://localhost:3000
npm test               # Kenyan phone formats + WhatsApp links (vitest)
```

| Script | What it does |
|---|---|
| `npm run frames` | Masters in `assets-src/` → AVIF/WebP sizes in `public/`, OG PNGs, head position for the hero (`content/images.generated.json`) |
| `npm run palette` | Each hat's dominant OKLCH colour → tint, deep, ink, soft, with contrast checks (`content/palette.generated.json`) |
| `npm run assets` | Both of the above |
| `npm run record -- --format=reel` | Records the Instagram auto-scroll (see below) |

Environment variables: `PAYSTACK_SECRET_KEY` (switches checkout from the mock to Paystack M-PESA STK push),
`NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap), `NEXT_PUBLIC_PITCH_FOR` ("Concept for <client>" in the footer).
URL flags for testing: `?reduced` (reduced motion), `?savedata` (data saver), `?record=1&format=reel|feed`.

## Live demo and deploys

Live at **https://brim-and-crown.vercel.app** (Vercel project `brim-and-crown`, code in the private GitHub repo
`IanAlindi/brim-and-crown`).

- **Push to `main`** and Vercel builds and publishes it to the live address within a couple of minutes.
- **Push any other branch** and Vercel builds a preview with its own address, visible only to people signed in to the
  Vercel team, so work in progress stays private.
- The demo asks search engines not to index it. At launch on a real domain, set `NEXT_PUBLIC_SITE_URL` in the Vercel
  project and that switches off (`src/brand/site.ts`).

## Installed versions

Next.js 16.4.6 (Turbopack, App Router) · React 19.3.1 · TypeScript 5.9.3 (strict) · Tailwind CSS 4.3.5 ·
GSAP 3.15.1 (ScrollTrigger, SplitText) · Lenis 1.3.28 · zustand 5.1.0 · zod 4.6.7 · culori 4.0.2 · sharp 0.35.5 ·
tsx 4.23.15 · vitest 5.1.1. Fonts: Mona Sans and Newsreader (SIL OFL 1.1), self-hosted by `next/font` at build time.

TypeScript is pinned to 5.x: `typescript@latest` installed 7.0 (the native compiler), which Next's type-check step
may not support yet. Vitest 5 needs `@rolldown/binding-win32-x64-msvc` on Windows because npm skips optional
native bindings (npm/cli#4828); it is in devDependencies.

## Where things live

```
src/app            routes: /, /hats/[slug] (+ opengraph-image), /checkout, /fit, /api/pay/*, /lab/tile (dev only)
src/components     sections/ (Hero, Manifesto, Anatomy, HatWall, ColourRooms, Worn, NightRoom, FitGuide, HowToOrder, Footer),
                   product/, checkout/, Nav, BagDrawer, Placard, Stitch, HatImage
src/motion         MotionProvider (Lenis + ScrollTrigger), room.ts (the colour bleed), prefs, spring, viewTransition, RecordMode
src/commerce       bag store, phone (zod), whatsapp, payments (mock), paystack (server-only), money
src/brand          brand.config.ts: every brand string, contact and delivery rule
src/styles         tokens.css (OKLCH tokens, registered room colour)
content            products.ts, images.generated.json, palette.generated.json
scripts            frames.ts, palette.ts, record.ts
assets-src         2048px masters (git-ignored; keep them in the client's drive)
```

## Performance

The brief asks for Lighthouse mobile. **Lighthouse was not run in this session** (the tool call was blocked by the
session's permissions). The numbers below were measured over the Chrome DevTools protocol in the same conditions
Lighthouse's mobile profile uses: 390×844 at 2×, 4× CPU slowdown, 150 ms RTT, 1.6 Mbps down, cache off, production build.

| Page | FCP | LCP | CLS | Long-task time* | JS (transfer) | Transfer before interaction |
|---|---|---|---|---|---|---|
| Home | 2.4 s | 2.4 s | 0.005 | 1.4 s | 210 KB | 928 KB |
| Product | 1.7 s | 2.3 s | 0 | 1.2 s | 213 KB | 552 KB |
| Checkout | 1.2 s | 1.2 s | 0 | 0.9 s | 240 KB | 511 KB |
| Fit guide | 1.8 s | 1.8 s | 0 | 1.2 s | 210 KB | 481 KB |

\* sum of (long task − 50 ms) during load, the same idea as Lighthouse's TBT.

Against the budget: LCP < 2.5 s ✓, CLS < 0.05 ✓, transfer ≤ 2.5 MB ✓. **JS ≤ 180 KB ✗** (210–240 KB) and the
main thread is busy for 1–1.5 s on a throttled phone. About 115 KB is the Next.js + React runtime and 44 KB is GSAP
with ScrollTrigger, so the budget needs structural work rather than trimming:
1. Make the static parts of each section server components and keep only small client islands (fewer hydrated nodes).
2. Initialise the pinned sections below the fold (Anatomy, Colour Rooms, Midnight) on first approach instead of at load.
3. Load `zod` on the checkout only after the first keystroke.

To run Lighthouse yourself: `npx lighthouse http://localhost:3000 --view` (mobile is its default).

## Recording mode (Instagram)

`/?record=1&format=reel` (1080×1920) or `&format=feed` (1080×1350) runs a fixed auto-scroll with Lenis: hold 2 s,
Crowning 7 s, Manifesto 3 s, Anatomy 6 s, Wall 4 s, Colour Rooms 8 s, Worn 3 s, Midnight 3 s, Footer 3 s.

`npm run record -- --format=reel --url=http://localhost:3000` captures it with the installed Chrome as a JPEG frame
sequence in `/recordings/` and prints the ffmpeg command for an .mp4. The brief named Playwright; it isn't installed, so
the script uses the DevTools protocol directly. Headless screencast delivered only ~4 fps on the build machine, which
is too choppy for a reel: for a smooth 30 fps take, open the `?record=1` URL in a normal Chrome window at
1080×1920 and capture it with a screen recorder. Sample frames are in `screenshots/final/`.

## Screenshots

`screenshots/phase-0/` style tile · `phase-1/` hero calibration · `phase-2/` full page, shop flow · `phase-3/` reduced
motion · `final/` every section at 1440×900 and 390×844, product, fit and checkout pages, an OG image and reel frames.
