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
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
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

async function portrait() {
  const file = join(SRC, "portrait", "portrait-a.png");
  try { await stat(file); } catch { return; }
  const dir = join(OUT, "portrait");
  await mkdir(dir, { recursive: true });
  // Law 1: force true greyscale (chroma 0) but keep the alpha channel.
  const trimmed = await sharp(file).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const grey = await sharp(trimmed.data).ensureAlpha().modulate({ saturation: 0 }).png().toBuffer({ resolveWithObject: true });
  // Find the head: first opaque row is the top of the head; the widest opaque span within the top 18% is the skull.
  const { data, info } = await sharp(grey.data).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  const opaque = (x: number, y: number) => data[(y * W + x) * C + 3] > 128;
  let top = 0;
  outer: for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (opaque(x, y)) { top = y; break outer; }
  // The neck is the narrowest row below the head; the head bottom is just above it.
  const span = (y: number) => { let l = -1, r = -1; for (let x = 0; x < W; x++) if (opaque(x, y)) { if (l < 0) l = x; r = x; } return [l, r]; };
  let left = W, right = 0;
  for (let y = top; y < top + H * 0.18; y++) { const [l, r] = span(y); if (l >= 0) { left = Math.min(left, l); right = Math.max(right, r); } }
  let bottom = top, narrow = W;
  for (let y = Math.round(top + H * 0.2); y < top + H * 0.5; y++) { const [l, r] = span(y); const w = r - l; if (l >= 0 && w < narrow) { narrow = w; bottom = y; } }
  const head = { top: top / H, bottom: bottom / H, left: left / W, right: right / W, cx: (left + right) / 2 / W };
  const variants = await encode(sharp(grey.data), join(dir, "portrait"), [1400, 900, 600], true);
  manifest.portrait = { src: rel(join(dir, "portrait")), width: W, height: H, variants, head };
  console.log("portrait", W, "x", H, "head", JSON.stringify(head));
}

await hats();
await sides();
await worn();
await portrait();
await mkdir(join(ROOT, "content"), { recursive: true });
await writeFile(join(ROOT, "content", "images.generated.json"), JSON.stringify(manifest, null, 2));
console.log("wrote content/images.generated.json");
