# Shoot guide: client hats on a phone

The site only looks like a gallery if every hat is shot the same way. One afternoon, one setup, every hat.

## Kit

- A phone on a tripod (any recent phone), set to its main 1× lens, not portrait mode
- A white sweep: a large sheet of white card curved from the wall onto the table
- Two diffused lights (softboxes, or LED panels through baking paper), one each side, the left one a little stronger
- A lazy Susan (turntable) if you want turntable frames for the product page
- A small clear stand or a ball of white tissue inside the crown to hold its shape

## Settings (lock them before the first hat)

- Exposure and focus locked (long-press on the hat until AE/AF lock shows)
- White balance fixed (no auto): use the camera's daylight setting or a pro camera app
- No filters, no HDR, no portrait blur
- Camera slightly above the hat (about 10°), the brim pointing to the lower left of the frame
- The hat fills about 75% of the frame width

## Shots per hat

1. **Front three-quarter** (the main image): brim to the lower left.
2. **Strict side**: brim pointing right, camera level with the hat (needed for the Anatomy hat; nice for all).
3. **Optional turntable**: 36 photos, turning the lazy Susan 10° between each, without touching the camera.
4. **Worn**: one or two photos of a person wearing it, anywhere with good light. The site turns everything but the
   hat to black and white (see step 3 below).

## After the shoot

1. Remove the background: any background-removal tool that exports a **transparent PNG** (Photoshop, Photopea,
   remove.bg, Magnific's background removal). Check the edges against a coloured background.
2. Name files by slug (`assets-src/hats/round-1/<slug>.png`, `assets-src/hats/side/<slug>-side.png`).
3. Worn photos: convert to black and white and mask the hat back to colour (Photoshop: Black & White adjustment layer,
   paint the hat out of its mask). Save to `assets-src/worn/<slug>.png`.
4. Run `npm run assets`, then follow [REBRAND.md](REBRAND.md) step 2.

## Checklist

- [ ] Same light, angle and distance for every hat
- [ ] No logos you don't have permission to show
- [ ] Brim to the lower left on every front shot
- [ ] Edges clean on a coloured background
- [ ] Each photo at least 1600px wide
