# ASSETS — every asset, its source, licence and status

Status values: **in repo** · **to make** (we generate it) · **to source** (needs photos, generation or your OK) · **reference only** (never ships).

## Fonts

| Asset | Source | Licence | Status |
|---|---|---|---|
| Mona Sans variable (wdth 75–125, wght 200–900) | [github/mona-sans](https://github.com/github/mona-sans); also Google Fonts | SIL OFL 1.1 | Style tile loads it from Google Fonts. **To source** for self-hosting in Phase 1 (download needs your OK). |
| Newsreader variable (opsz 6–72, wght 200–800) | Google Fonts (Production Type) | SIL OFL 1.1 | Same as above. |

## Hats: AI-generated (demo)

The shop sells different hats from different makers. For the demo, every hat is AI-generated from the single template in
[docs/HAT_PROMPTS.md](docs/HAT_PROMPTS.md), so all of them share one light, angle and background. Record the tool, model
and exact prompt for each image, and check the tool's terms allow commercial use. One sample (Clay) is approved before
the rest. Never use product photos copied from brand or retailer sites. Real clients use their own or their suppliers'
photos. Palette seeds (clay, jacaranda, coffee, forest, rain, sun, midnight, ocean) stay
as fallbacks until the photos exist.

| Asset | Spec | Source | Licence | Status |
|---|---|---|---|---|
| Product images, round 1: 8 hats | 3/4 front, transparent background, no logos or words, 2048 × 2048 PNG; files and prompts in docs/HAT_PROMPTS.md | Magnific, GPT 2.6, quality high, transparent; 25 Nov 2026; 175 credits each (1,400 total) | Magnific (Premium plan) output; **confirm Magnific's terms allow commercial use before a client launch** | **made**, waiting for designer approval |
| First test: plain terracotta cap × 4 | 2 × Nano Banana 2.1 (grey background), 2 × GPT 2.6 (transparent) | Magnific, 25 Nov 2026; 480 credits | same | reference only (assets-src/hats/first-test/) |
| Cutouts | transparent PNG/AVIF cut from the photos | background removal (tool to confirm) | derived | **to make** |
| Extra views | side view and back view per hat, same template | image generator | same | **to make** after the sample is approved |
| Hero hat | one cutout; descent + scroll-driven tilt | derived | — | **to make** |
| Side view for Anatomy | one cap photographed side-on, or a drawn side view | photo or SVG | — | **to source** |
| Turntable (36 frames) | only when a client shoots one (SHOOT_GUIDE.md) | client | client-owned | not used in the demo |
| Palette | swatch / tint / deep / ink_on_tint / soft_on_tint | `scripts/palette.ts` → `content/palette.generated.json` | derived | **to make**; seeds in DESIGN.md until then |

## People and places

| Asset | Spec | Source | Licence | Status |
|---|---|---|---|---|
| Hero portrait (no hat) | mid-chest up, neutral silver-gelatin tone, head position fixed for the landing | AI-generated synthetic person (placeholder for client launches) | generated; record tool + terms | **to source** |
| Hero portrait, mobile crop | head and shoulders | same | same | **to make** (crop) |
| Worn in Nairobi × 6 | monochrome with only the hat in colour; captions in BRIEF | AI-generated or client shoot; composite via segmentation mask | generated / client | **to source** |
| Midnight room shot | hat lit from one side on night | turntable frame + lighting pass | derived | **to make** |
| Kenyan place colour references | red-earth roads, jacaranda trees, city forest, rain skies | photos | varies | **not collected**: downloading reference images needs your OK |

## Generated in code (no files to license)

| Asset | How | Status |
|---|---|---|
| Grain tile, 256px | SVG feTurbulence rendered to PNG at build | **to make** |
| Preloader and footer wordmarks in running stitch | SVG paths from Mona Sans outlines (OFL permits) | **to make** |
| Hat-part drawings, pegs, head profile, tape | hand-built SVG | **to make** (placeholder cap drawing exists in the style tile) |
| Sounds (felt brush, thup, stitch, room tone) | Web Audio synthesis | **to make** |
| Open Graph placards | `next/og` at request time | **to make** |

## Research (never ships to `/public`)

| Asset | Source | Licence | Status |
|---|---|---|---|
| `/research/inspiration/trendora-*.png` | Designer-supplied screenshots of a Dribbble shot by Heloxone Design Studio | © the authors; reference only | **reference only** |
| `/research/hats/**` | Unsplash, Pexels and Pinterest search grids from the dropped stock-photo search (25 Nov) | © the photographers; reference only | **reference only** |
| `/research/screens/**` | Screenshots and extraction output of the 12 references (plus Lenis and Dribbble search grids) | © the site owners; reference only | **reference only** |

`/public/CREDITS.md` will be created in Phase 1 and list every shipped asset with its licence.

## Generated with Magnific, 25 Nov 2026 (all GPT 2.6, quality high, 2k)

| File (assets-src/) | Use | Settings | Credits |
|---|---|---|---|
| hats/round-1/*.png (10: graffiti-trucker, splatter-bucket, flame-fitted, stencil-snapback, patchwork-cap, faux-fur-bucket, corduroy-camp-cap, faded-olive-dad-cap, sun-visor, fisherman-cap) | products, hero, rooms | 1:1, transparent background; prompts in docs/HAT_PROMPTS.md | 175 each |
| hats/side/faded-olive-dad-cap-side.png | Anatomy | 1:1, transparent, reference: faded olive dad cap | 175 |
| portrait/portrait-a.png (+ portrait-b, unused) | hero | 3:4, transparent; synthetic person, placeholder for client launches | 175 each |
| worn/*.png (6: biashara-street, kenyatta-avenue, ngong-road, westlands, uhuru-park, kilimani) | Worn in Nairobi, product pages | 3:4 or 4:3, hat as reference image, selective colour; synthetic people | 175 each |
| hats/first-test/*.png (4) | reference only | 2 × Nano Banana 2.1, 2 × GPT 2.6 | 480 total |
| portrait/worn/*.png (5: corduroy-camp-cap, flame-fitted, faded-olive-dad-cap, graffiti-trucker, patchwork-cap) | hero: the same man wearing each crowning cap | 3:4, transparent; edits of portrait-a with the hat as a second reference | 175 each |
| portrait/worn-mask/*.png (5, same slugs) | hero: exact cap outline, cuts the falling cap and limits colour to the cap | SAM 3.1 segmentation ("baseball cap") of each worn photo | 35 each |
| portrait/worn-test/*.png (2) | reference only | GPT 2.6 vs Nano Banana 2.1 for the worn edit; GPT 2.6 kept the face and light | — |

Total before the hero rework: about 4,500 credits; the worn hero set adds about 1,050. Processed outputs (AVIF/WebP, OG PNGs) are in `public/products`, `public/portrait`, `public/worn`.
Commercial use: check Magnific's terms before a client launch. People are AI-generated, not real individuals.
