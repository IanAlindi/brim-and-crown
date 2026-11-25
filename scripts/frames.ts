/**
 * Image pipeline: turns the 2048px masters in /assets-src into web images in /public and writes
 * content/images.generated.json (sizes, plus where the portrait's head is, so hats can land on it).
 *
 *   npm run frames
 *
 * Drop a new hat master into assets-src/hats/round-1/<slug>.png (transparent PNG) and run it again.
 * The name keeps the brief's "frames" script: when a client shoots a turntable, its frames go through here too.
 */
import sharp, { type Sharp } from "sharp";
import { readdir, mkdir, writeFile, stat, readFile } from "node:fs/promises";
import { join, basename, extname } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "assets-src");
const OUT = join(ROOT, "public");

type Variant = { w: number; h: number; avif: string; webp: string };
type Entry = { src: string; width: number; height: number; variants: Variant[] };
const manifest: {
  hats: Record<string, Entry>;
  sides: Record<string, Entry>;
  worn: Record<string, Entry>;
  portrait?: Entry & { head: { top: number; bottom: number; left: number; right: number; cx: number } };
} = { hats: {}, sides: {}, worn: {} };

const rel = (p: string) => "/" + p.slice(OUT.length + 1).split("\\").join("/");

async function encode(input: Sharp, outBase: string, widths: number[], alpha: boolean): Promise<Variant[]> {
  const meta = await input.metadata();
  const variants: Variant[] = [];
  for (const w of widths) {
    const width = Math.min(w, meta.width!);
    const resized = input.clone().resize({ width, withoutEnlargement: true });
    const { info } = await resized.clone().toBuffer({ resolveWithObject: true });
    const avif = `${outBase}-${width}.avif`;
    const webp = `${outBase}-${width}.webp`;
    await resized.clone().avif({ quality: alpha ? 58 : 52, effort: 6 }).toFile(avif);
    await resized.clone().webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(webp);
    variants.push({ w: info.width, h: info.height, avif: rel(avif), webp: rel(webp) });
  }
  return variants;
}

async function files(dir: string) {
  try {
    return (await readdir(dir)).filter((f) => extname(f).toLowerCase() === ".png").map((f) => join(dir, f));
  } catch {
    return [];
  }
}

async function hats() {
  for (const file of await files(join(SRC, "hats", "round-1"))) {
    const slug = basename(file, ".png");
    const dir = join(OUT, "products", slug);
    await mkdir(dir, { recursive: true });
    // Trim transparent margins so every hat's box is the hat itself, then pad 2% so edges never touch.
    const trimmed = await sharp(file).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
    const pad = Math.round(trimmed.info.width * 0.02);
    const img = sharp(trimmed.data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } });
    const { info } = await img.clone().toBuffer({ resolveWithObject: true });
    const variants = await encode(sharp(await img.png().toBuffer()), join(dir, "hat"), [1200, 800, 640, 360], true);
    // a small PNG for Open Graph images (next/og cannot read AVIF/WebP)
    await sharp(await img.png().toBuffer()).resize({ width: 560 }).png({ compressionLevel: 9, palette: true }).toFile(join(dir, "hat-og.png"));
    manifest.hats[slug] = { src: rel(join(dir, "hat")), width: info.width, height: info.height, variants };
    console.log("hat", slug, info.width, "x", info.height);
  }
}

async function sides() {
  for (const file of await files(join(SRC, "hats", "side"))) {
    const slug = basename(file, ".png").replace(/-side$/, "");
    const dir = join(OUT, "products", slug);
    await mkdir(dir, { recursive: true });
    const trimmed = await sharp(file).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
    const variants = await encode(sharp(trimmed.data), join(dir, "side"), [1400, 800], true);
    manifest.sides[slug] = { src: rel(join(dir, "side")), width: trimmed.info.width, height: trimmed.info.height, variants };
    console.log("side", slug);
  }
}

async function worn() {
  const dir = join(OUT, "worn");
  await mkdir(dir, { recursive: true });
  for (const file of await files(join(SRC, "worn"))) {
    const slug = basename(file, ".png");
    // Trim a film-style border if the generator added one (Uhuru Park did).
    let img = sharp(file);
    const t = await sharp(file).trim({ background: "#000000", threshold: 40 }).toBuffer({ resolveWithObject: true }).catch(() => null);
    const m = await sharp(file).metadata();
    if (t && t.info.width < m.width! * 0.995 && t.info.width > m.width! * 0.9) img = sharp(t.data);
    const buf = await img.png().toBuffer({ resolveWithObject: true });
    const variants = await encode(sharp(buf.data), join(dir, slug), [1400, 800], false);
    manifest.worn[slug] = { src: rel(join(dir, slug)), width: buf.info.width, height: buf.info.height, variants };
    console.log("worn", slug, buf.info.width, "x", buf.info.height);
  }
}

/** Silhouette landmarks from the alpha channel: head box, the neck (narrowest row under the head) and shoulder width. */
async function landmarks(buf: Buffer) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  const opaque = (x: number, y: number) => data[(y * W + x) * C + 3] > 128;
  const span = (y: number) => { let l = -1, r = -1; for (let x = 0; x < W; x++) if (opaque(x, y)) { if (l < 0) l = x; r = x; } return [l, r]; };
  let top = 0;
  outer: for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (opaque(x, y)) { top = y; break outer; }
  let left = W, right = 0;
  for (let y = top; y < top + H * 0.16; y++) { const [l, r] = span(y); if (l >= 0) { left = Math.min(left, l); right = Math.max(right, r); } }
  let neckY = top, neck = W, neckCx = W / 2;
  for (let y = Math.round(top + H * 0.2); y < Math.min(H - 1, top + H * 0.55); y++) {
    const [l, r] = span(y); if (l >= 0 && r - l < neck) { neck = r - l; neckY = y; neckCx = (l + r) / 2; }
  }
  const sy = Math.round(H * 0.93); const [sl, sr] = span(sy);
  return { W, H, data, C, top, left, right, neckY, neckCx, shoulders: sr - sl };
}

async function portrait() {
  const file = join(SRC, "portrait", "portrait-a.png");
  try { await stat(file); } catch { return; }
  const dir = join(OUT, "portrait");
  await mkdir(dir, { recursive: true });
  // Kept uncropped so every worn version shares its coordinates. Law 1: true greyscale, alpha kept.
  const grey = await sharp(file).ensureAlpha().modulate({ saturation: 0 }).png().toBuffer();
  const base = await landmarks(grey);
  const { W, H } = base;
  const head = { top: base.top / H, bottom: base.neckY / H, left: base.left / W, right: base.right / W, cx: (base.left + base.right) / 2 / W };
  const variants = await encode(sharp(grey), join(dir, "portrait"), [1400, 900, 600], true);

  // Worn versions (the same man actually wearing each hat): align to the base by neck and shoulders,
  // find the hat's box from its colour, and force everything outside that box to greyscale.
  const worn: Record<string, { variants: Variant[]; hatBox: { l: number; t: number; w: number; h: number }; cut?: Variant[] }> = {};
  for (const f of await files(join(SRC, "portrait", "worn"))) {
    const slug = basename(f, ".png");
    const raw = await sharp(f).ensureAlpha().resize(W, H, { fit: "fill" }).png().toBuffer();
    const m = await landmarks(raw);
    const s = base.shoulders / m.shoulders;
    const rw = Math.round(W * s), rh = Math.round(H * s);
    const dx = Math.round(base.neckCx - m.neckCx * s), dy = Math.round(base.neckY - m.neckY * s);
    const scaled = await sharp(raw).resize(rw, rh).png().toBuffer();
    const sl = Math.max(0, -dx), st = Math.max(0, -dy);
    const cw = Math.min(rw - sl, W - Math.max(0, dx)), ch = Math.min(rh - st, H - Math.max(0, dy));
    const piece = await sharp(scaled).extract({ left: sl, top: st, width: cw, height: ch }).png().toBuffer();
    const aligned = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: piece, left: Math.max(0, dx), top: Math.max(0, dy) }]).png().toBuffer();
    // hat box: pixels that changed against the hatless base, or are saturated, in the top 60% (quarter size for speed)
    const q = await sharp(aligned).resize(Math.round(W / 4), Math.round(H / 4)).raw().toBuffer({ resolveWithObject: true });
    const qb = await sharp(grey).resize(Math.round(W / 4), Math.round(H / 4)).raw().toBuffer({ resolveWithObject: true });
    let l = Infinity, t = Infinity, r = -1, b = -1;
    for (let y = 0; y < q.info.height * 0.6; y++) for (let x = 0; x < q.info.width; x++) {
      const i = (y * q.info.width + x) * 4; if (q.data[i + 3] < 160) continue;
      const mx = Math.max(q.data[i], q.data[i + 1], q.data[i + 2]), mn = Math.min(q.data[i], q.data[i + 1], q.data[i + 2]);
      const lum = (q.data[i] + q.data[i + 1] + q.data[i + 2]) / 3, baseLum = qb.data[i], baseA = qb.data[i + 3];
      const changed = baseA < 60 || Math.abs(lum - baseLum) > 70;
      if (mx - mn > 34 || (changed && y < q.info.height * 0.42)) { l = Math.min(l, x); t = Math.min(t, y); r = Math.max(r, x); b = Math.max(b, y); }
    }
    if (r < 0) { console.warn("worn", slug, "no coloured hat found; skipped"); continue; }
    const pad = 6;
    let box = { left: Math.max(0, l * 4 - pad), top: Math.max(0, t * 4 - pad), width: Math.min(W, (r - l + 1) * 4 + pad * 2), height: Math.min(H, (b - t + 1) * 4 + pad * 2) };
    box.width = Math.min(box.width, W - box.left); box.height = Math.min(box.height, H - box.top);

    // A segmentation mask of the worn cap (assets-src/portrait/worn-mask/<slug>.png, white = cap), aligned like the photo,
    // gives the exact cap as it sits on his head: that is what falls during the descent, so the hand-over is seamless.
    let mask: Buffer | null = null;
    const maskFile = join(SRC, "portrait", "worn-mask", `${slug}.png`);
    try {
      await stat(maskFile);
      const m0 = await sharp(maskFile).resize(W, H, { fit: "fill" }).extractChannel(0).raw().toBuffer();
      const ms = await sharp(m0, { raw: { width: W, height: H, channels: 1 } }).resize(rw, rh).extractChannel(0).raw().toBuffer();
      const mpiece = await sharp(ms, { raw: { width: rw, height: rh, channels: 1 } }).extract({ left: sl, top: st, width: cw, height: ch }).png().toBuffer();
      // sharp applies composite last, so place the mask first, then read it back as one channel
      const placed = await sharp({ create: { width: W, height: H, channels: 3, background: { r: 0, g: 0, b: 0 } } })
        .composite([{ input: mpiece, left: Math.max(0, dx), top: Math.max(0, dy) }]).png().toBuffer();
      mask = await sharp(placed).extractChannel(0).blur(1.2).raw().toBuffer();
      if (mask.length !== W * H) throw new Error(`mask has ${mask.length / (W * H)} channels`);
      let ml = W, mt = H, mr = -1, mb = -1;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (mask[y * W + x] > 128) { ml = Math.min(ml, x); mt = Math.min(mt, y); mr = Math.max(mr, x); mb = Math.max(mb, y); }
      if (mr > 0) box = { left: Math.max(0, ml - 4), top: Math.max(0, mt - 4), width: Math.min(W - ml + 4, mr - ml + 9), height: Math.min(H - mt + 4, mb - mt + 9) };
    } catch (e) { if ((e as NodeJS.ErrnoException).code !== "ENOENT") console.warn("worn", slug, "mask failed:", e); mask = null; }

    // Law 1: only the hat keeps colour. With a mask that is exactly the cap's pixels; without one, the measured box.
    let colourHat: Buffer = await sharp(aligned).extract(box).png().toBuffer();
    let capCut: Buffer | null = null;
    if (mask) {
      const rgb = await sharp(aligned).extract(box).ensureAlpha().raw().toBuffer();
      const a = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).extract(box).extractChannel(0).raw().toBuffer();
      if (a.length !== box.width * box.height) throw new Error("cap mask is not one channel");
      const rgba = Buffer.alloc(box.width * box.height * 4);
      for (let p = 0; p < box.width * box.height; p++) {
        rgba[p * 4] = rgb[p * 4]; rgba[p * 4 + 1] = rgb[p * 4 + 1]; rgba[p * 4 + 2] = rgb[p * 4 + 2];
        rgba[p * 4 + 3] = Math.round((a[p] * rgb[p * 4 + 3]) / 255);
      }
      capCut = await sharp(rgba, { raw: { width: box.width, height: box.height, channels: 4 } }).png().toBuffer();
      colourHat = capCut;
    }
    const final = await sharp(await sharp(aligned).modulate({ saturation: 0 }).png().toBuffer())
      .composite([{ input: colourHat, left: box.left, top: box.top }]).png().toBuffer();
    // the exact cap as worn: this is what falls during the descent, so the hand-over to the worn photo is seamless
    const cut = capCut ? await encode(sharp(capCut), join(dir, `worn-${slug}-cap`), [900, 520], true) : undefined;
    // a small PNG for the home link preview (next/og cannot read AVIF/WebP): head and shoulders, fading out at the chest
    {
      const crop = { left: Math.round(W * 0.06), top: Math.round(H * 0.09), width: Math.round(W * 0.88), height: Math.round(H * 0.69) };
      const og = await sharp(final).extract(crop).resize({ width: 600 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const { width: ow, height: oh } = og.info;
      for (let y = Math.floor(oh * 0.7); y < oh; y++) {
        const f = Math.max(0, (oh - y) / (oh * 0.3));
        for (let x = 0; x < ow; x++) og.data[(y * ow + x) * 4 + 3] = Math.round(og.data[(y * ow + x) * 4 + 3] * f);
      }
      await sharp(og.data, { raw: { width: ow, height: oh, channels: 4 } }).png({ compressionLevel: 9 }).toFile(join(dir, `og-${slug}.png`));
    }
    worn[slug] = {
      variants: await encode(sharp(final), join(dir, `worn-${slug}`), [1400, 900, 600], true),
      hatBox: { l: box.left / W, t: box.top / H, w: box.width / W, h: box.height / H },
      ...(cut ? { cut } : {}),
    };
    console.log("worn portrait", slug, "scale", s.toFixed(3), "offset", dx, dy, "hat", JSON.stringify(worn[slug].hatBox));
  }
  manifest.portrait = { src: rel(join(dir, "portrait")), width: W, height: H, variants, head, worn } as typeof manifest.portrait;
  console.log("portrait", W, "x", H, "head", JSON.stringify(head));
}

// npm run frames -- --only=portrait   re-runs one step and keeps the rest of the manifest
const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1];
if (only) {
  try { Object.assign(manifest, JSON.parse(await readFile(join(ROOT, "content", "images.generated.json"), "utf8"))); } catch {}
}
if (!only || only === "hats") await hats();
if (!only || only === "sides") await sides();
if (!only || only === "worn") await worn();
if (!only || only === "portrait") await portrait();
await mkdir(join(ROOT, "content"), { recursive: true });
await writeFile(join(ROOT, "content", "images.generated.json"), JSON.stringify(manifest, null, 2));
console.log("wrote content/images.generated.json");
