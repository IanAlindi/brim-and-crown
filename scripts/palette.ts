/**
 * Palette: reads each hat cut-out, finds its dominant colour in OKLCH and derives the room colours.
 *
 *   npm run palette
 *
 * Rules (DESIGN.md): tint L .90 C .035, deep L .30 C .06, ink L .20 C .02, soft L .43 C .02, all at the hat's hue.
 * Hats with almost no colour get a near-grey room (low chroma) so Law 1 still holds.
 * Every text pair is checked against WCAG; the script fails if one drops below 4.5:1.
 */
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import { join, basename } from "node:path";
import { converter, formatHex, toGamut, wcagContrast } from "culori";

const ROOT = process.cwd();
const DIR = join(ROOT, "assets-src", "hats", "round-1");
const toOklch = converter("oklch");
const clamp = toGamut("rgb", "oklch");
const hex = (l: number, c: number, h: number) => formatHex(clamp({ mode: "oklch", l, c, h }))!;

type Hat = { swatch: string; hue: number; chroma: number; tint: string; deep: string; ink: string; soft: string; tintC: number; contrast: Record<string, number> };
const out: Record<string, Hat> = {};
let failed = false;

for (const f of (await readdir(DIR)).filter((n) => n.endsWith(".png"))) {
  const slug = basename(f, ".png");
  const { data, info } = await sharp(join(DIR, f)).resize(160, 160, { fit: "inside" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  // Weighted hue histogram (36 bins). Weight = chroma, so saturated paint wins over black and white areas.
  const bins = Array.from({ length: 36 }, () => ({ w: 0, l: 0, c: 0, n: 0, hx: 0, hy: 0 }));
  let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const o = toOklch({ mode: "rgb", r: data[i] / 255, g: data[i + 1] / 255, b: data[i + 2] / 255 });
    total++;
    if (!o.c || o.c < 0.025 || o.h === undefined) continue;
    const b = bins[Math.floor(o.h / 10) % 36];
    b.w += o.c; b.l += o.l * o.c; b.c += o.c * o.c; b.n++;
    b.hx += Math.cos((o.h * Math.PI) / 180) * o.c; b.hy += Math.sin((o.h * Math.PI) / 180) * o.c;
  }
  // Merge each bin with its neighbours so a hue split across two bins still counts as one colour.
  const score = bins.map((_, i) => bins[(i + 35) % 36].w + bins[i].w * 1.5 + bins[(i + 1) % 36].w);
  const best = score.indexOf(Math.max(...score));
  const group = [bins[(best + 35) % 36], bins[best], bins[(best + 1) % 36]];
  const w = group.reduce((s, b) => s + b.w, 0);
  const coloured = group.reduce((s, b) => s + b.n, 0) / Math.max(1, total);
  let hue = 250, swatchL = 0.3, swatchC = 0;
  if (w > 0) {
    hue = (Math.atan2(group.reduce((s, b) => s + b.hy, 0), group.reduce((s, b) => s + b.hx, 0)) * 180) / Math.PI;
    if (hue < 0) hue += 360;
    swatchL = group.reduce((s, b) => s + b.l, 0) / w;
    swatchC = group.reduce((s, b) => s + b.c, 0) / w;
  }
  // A hat whose colour covers under 6% of it (e.g. black with a white stencil) keeps a near-grey room.
  const tintC = coloured < 0.06 ? 0.008 : 0.035;
  const deepC = coloured < 0.06 ? 0.012 : 0.06;
  const inkC = coloured < 0.06 ? 0.006 : 0.02;
  const hat: Hat = {
    swatch: hex(swatchL, swatchC, hue), hue: Math.round(hue * 10) / 10, chroma: Math.round(swatchC * 1000) / 1000,
    tint: hex(0.9, tintC, hue), deep: hex(0.3, deepC, hue), ink: hex(0.2, inkC, hue), soft: hex(0.43, inkC, hue), tintC,
    contrast: {},
  };
  hat.contrast = {
    ink_on_tint: +wcagContrast(hat.ink, hat.tint).toFixed(2),
    soft_on_tint: +wcagContrast(hat.soft, hat.tint).toFixed(2),
    deep_on_tint: +wcagContrast(hat.deep, hat.tint).toFixed(2),
    deep_on_paper: +wcagContrast(hat.deep, "#d7d9dc").toFixed(2),
  };
  for (const [k, v] of Object.entries(hat.contrast)) if (v < 4.5) { failed = true; console.error(`FAIL ${slug} ${k} ${v}`); }
  out[slug] = hat;
  console.log(slug.padEnd(22), "hue", String(hat.hue).padStart(5), "swatch", hat.swatch, "tint", hat.tint, "coloured", (coloured * 100).toFixed(0) + "%", JSON.stringify(hat.contrast));
}

await writeFile(join(ROOT, "content", "palette.generated.json"), JSON.stringify(out, null, 2));
console.log("wrote content/palette.generated.json");
if (failed) process.exit(1);
