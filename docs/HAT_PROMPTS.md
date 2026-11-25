# Hat prompts: Brim & Crown demo

The demo hats are cool, realistic streetwear hats, some plain and some customised (graffiti, paint, hand-painted
artwork, patchwork). Every one comes from the same template, so the set still looks like one shop's photography.

**Tool:** Magnific, model **GPT 2.6**, quality `high`, **transparent background** on, 1:1 at 2k (2048 × 2048).
175 credits per image. It beat Nano Banana 2.1 in the first test because the transparent background removes the
cut-out step, so hats sit cleanly on the grey page and on the coloured rooms.

## Template

Replace `{HAT}` with one line from the table. Keep everything else word for word.

```
Photorealistic studio product photograph of a single {HAT}.
Three-quarter front view with the brim pointing toward the lower left, camera slightly above the hat,
the hat centred and filling about 75% of the frame. Isolated on a fully transparent background.
Soft diffused studio light from the upper left, gentle fill from the right, no cast shadow.
True-to-life materials and stitching, sharp focus.
No brand logos, no brand names, no readable words or letters, no person, no mannequin, no props. Square image.
```

Graffiti and stencil designs are asked for as **abstract shapes only, no letters**. Generated lettering tends to come out
as gibberish or as something close to a real brand mark.

## Round 1 (25 Nov 2026): 8 hats, files in `assets-src/hats/round-1/`

| # | File | Wall filter | `{HAT}` |
|---|---|---|---|
| 1 | graffiti-trucker.png | Caps | streetwear trucker cap with a white foam front panel hand-painted in vivid spray-paint graffiti: drips, bubbly abstract shapes and overspray in hot pink, electric blue, lime green and black (abstract shapes only, no letters), black mesh back panels, flat black brim |
| 2 | splatter-bucket.png | Buckets | black heavy-canvas bucket hat splattered and dripped with neon orange, cobalt blue and white acrylic paint, raw stitched brim edge |
| 3 | flame-fitted.png | Fitted | sky-blue wool fitted baseball cap with a hand-painted design of cream and orange flames licking up the crown, flat brim with a green undervisor |
| 4 | stencil-snapback.png | Caps | black snapback cap with white stencil-sprayed abstract geometric shapes and soft spray overspray across the front panels, flat brim with a green undervisor |
| 5 | patchwork-cap.png | Caps | patchwork baseball cap pieced from different denim washes, red plaid flannel and corduroy, visible contrast stitching, pre-curved brim in dark denim |
| 6 | faux-fur-bucket.png | Buckets | fuzzy lilac faux-fur bucket hat with a soft shaggy pile |
| 7 | corduroy-camp-cap.png | Caps | five-panel camp cap in burnt-orange wide-wale corduroy with contrast cream top-stitching and a thin braided rope across the front of the flat brim |
| 8 | faded-olive-dad-cap.png | Caps | vintage sun-faded olive green dad cap, garment-washed cotton twill, frayed brim edge and softly distressed panels, brass buckle strap |

Not covered yet: visors and fisherman caps (both are Wall filters in the brief).

The first test (a plain terracotta cotton cap, two Nano Banana 2.1 and two GPT 2.6 versions) is in
`assets-src/hats/first-test/` for reference.

## Extra views (once the set is approved)

- **Side view (for the Anatomy drawing):** swap the view line for `Strict side profile with the brim pointing right, camera level with the hat.`
- **Back view (product pages):** swap it for `Three-quarter back view showing the back closure, brim pointing away to the upper right.`

## Checks on every image

- No logo, letters or badge anywhere; regenerate if one appears.
- Same angle, light and scale as the rest of the set.
- Transparent background with clean edges (check on a coloured tint).
- Logged in ASSETS.md with model, settings, date and credits.

## Colour

Many of these hats carry several colours. `scripts/palette.ts` takes each hat's dominant colour for its room tint
(for example pink for the graffiti trucker, orange for the splatter bucket), and the contrast rules in DESIGN.md
still apply.
