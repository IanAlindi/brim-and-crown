# Re-skin for a client (under an hour)

Everything brand-specific is in **two files and one folder**. Nothing else needs editing.

## 1. Brand (10 minutes) — `src/brand/brand.config.ts`

- `name`, `wordmark` (the stitched wordmark and preloader use it), `shortName`, `domain`
- `tagline`, `headline.left` / `headline.right` (the hero splits around the head: keep each line short;
  at 1440px each side fits about 9 characters per line)
- `sub`, `description` (SEO), `disclaimer` (drop "concept shop" wording for a live launch)
- `whatsapp` (international format, no +), `phone`, `email`, `instagram`, `address`
- `delivery` zones: name, note, fee, cut-off, days
- `tone`: `"cool"` blue-grey gallery or `"warm"` stone
- Set `NEXT_PUBLIC_PITCH_FOR="Client name"` while pitching; remove it at launch.

## 2. Hats (30 minutes)

1. Photograph each hat with [SHOOT_GUIDE.md](SHOOT_GUIDE.md), or generate them with the template in
   [HAT_PROMPTS.md](HAT_PROMPTS.md). Export a **transparent PNG**, 3/4 front, brim to the lower left, about 2000px.
2. Save it as `assets-src/hats/round-1/<slug>.png` (the slug becomes the URL: `/hats/<slug>`).
   Optional: a strict side view as `assets-src/hats/side/<slug>-side.png` for the Anatomy section.
3. Add or edit the product in `content/products.ts`: name, colour, type, filter, material, price (KES), crown and brim
   in cm, sizes (`["One size"]` or `["S","M","L","XL"]`), size note, one-line note.
4. Run `npm run assets`. It cuts, sizes and encodes the images, finds each hat's colour, derives the room tints and
   checks every text pair is at least 4.5:1. It fails loudly if one isn't.
5. Choose which hats appear where, at the bottom of `content/products.ts`: `crowningOrder` (hero rotation; caps
   that sit naturally on a head), `rooms` (four distinct colours, with a line each), `nightHat`, `anatomyHat`, `worn`,
   and `shareHat` (the worn portrait on the home page's link preview; one of the `crowningOrder` caps).

## 3. People and places (15 minutes)

- Hero portrait: a person with **no hat**, head near the top, plain or transparent background, as
  `assets-src/portrait/portrait-a.png`.
- Hero worn photos: the **same person, same pose and light, wearing each hat** in `crowningOrder`, as
  `assets-src/portrait/worn/<slug>.png` (shoot them in one session without moving the camera, or generate them as
  edits of the portrait with the hat as a reference). Add a black-and-white mask of just the hat as
  `assets-src/portrait/worn-mask/<slug>.png` (white = hat; any segmentation tool, or paint it). `npm run frames`
  aligns each photo to the portrait, cuts the hat out with its mask and records where it sits; the hero drops that
  exact hat onto that spot. A hat without a worn photo is left out of the hero rotation.
- Worn photos: `assets-src/worn/<slug>.png`, black and white with only the hat in colour; list them in `worn`.

## 4. Check (5 minutes)

```bash
npm test
npm run build
npm run start
```

Open `/`, one product page, `/checkout` and `/?reduced`. Share a product link in WhatsApp to see its preview card.

## Going live with Paystack (M-PESA)

1. Client creates a Paystack Kenya account and enables M-PESA.
2. Set `PAYSTACK_SECRET_KEY` (test key first) in the host's environment. The checkout switches from the demo mock to
   a real STK push automatically; the key stays on the server.
3. In Paystack, set the webhook URL to `https://<domain>/api/pay/webhook`. Signatures are verified (HMAC-SHA512).
4. Replace the in-memory duplicate-webhook set in `src/commerce/paystack.ts` with the client's database, and fill in
   the fulfilment step in `src/app/api/pay/webhook/route.ts` (mark paid, notify the shop).
5. Test with Paystack's test numbers before switching to the live key.
