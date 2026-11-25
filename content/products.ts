/**
 * The shop's hats. Names are plain English; colours come from content/palette.generated.json (npm run palette),
 * images from content/images.generated.json (npm run frames). Products, prices and measurements are fictional.
 */
import images from "./images.generated.json";
import palette from "./palette.generated.json";

export type Filter = "Caps" | "Buckets" | "Fitted" | "Visors" | "Fisherman";
export const FILTERS: Array<"All" | Filter> = ["All", "Caps", "Buckets", "Fitted", "Visors", "Fisherman"];

export const SIZES = [
  { id: "S", range: "54–55 cm", min: 54, max: 55.9 },
  { id: "M", range: "56–57 cm", min: 56, max: 57.9 },
  { id: "L", range: "58–59 cm", min: 58, max: 59.9 },
  { id: "XL", range: "60–61 cm", min: 60, max: 61.9 },
] as const;
export type SizeId = (typeof SIZES)[number]["id"] | "One size";

type ImageEntry = { src: string; width: number; height: number; variants: { w: number; h: number; avif: string; webp: string }[] };
export type Palette = { swatch: string; hue: number; tint: string; deep: string; ink: string; soft: string; tintC: number };

export type Product = {
  slug: string;
  name: string;
  colour: string;
  type: string;
  filter: Filter;
  material: string;
  price: number;
  crown: number; // cm
  brim: number; // cm
  sizes: SizeId[];
  sizeNote: string;
  note: string;
  /** Three hairline callouts used in the hero and the product drawing, as fractions of the hat image box. */
  callouts: { label: string; x: number; y: number; dx: number; dy: number }[];
  /** How the hat sits on the hero portrait's head: width relative to the head, and offsets as fractions of head width. */
  fit?: { scale: number; x: number; y: number; rotate: number };
  image: ImageEntry;
  side?: ImageEntry;
  palette: Palette;
};

const base: Omit<Product, "image" | "side" | "palette">[] = [
  {
    slug: "corduroy-camp-cap", name: "Corduroy Camp Cap", colour: "Burnt orange", type: "Five-panel camp cap", filter: "Caps",
    material: "Wide-wale cotton corduroy, braided rope", price: 3000, crown: 10, brim: 6.5,
    sizes: ["One size"], sizeNote: "Adjustable 55–60 cm, cloth strap", note: "Cream contrast stitching and a rope across the brim.",
    callouts: [
      { label: "Crown · 10 cm", x: 0.5, y: 0.12, dx: -0.55, dy: -0.18 },
      { label: "Rope · braided cotton", x: 0.74, y: 0.6, dx: 0.62, dy: -0.36 },
      { label: "Brim · 6.5 cm", x: 0.12, y: 0.82, dx: -0.22, dy: 0.36 },
    ],
    fit: { scale: 1.32, x: -0.04, y: -0.44, rotate: -4 },
  },
  {
    slug: "flame-fitted", name: "Flame Fitted", colour: "Sky blue, hand-painted flames", type: "Fitted cap", filter: "Fitted",
    material: "Wool, hand-painted acrylic", price: 3600, crown: 12, brim: 7,
    sizes: ["S", "M", "L", "XL"], sizeNote: "Fitted. Measure your head first.", note: "Painted by hand, so no two are the same.",
    callouts: [
      { label: "Crown · 12 cm", x: 0.5, y: 0.1, dx: -0.55, dy: -0.18 },
      { label: "Flames · hand-painted", x: 0.55, y: 0.45, dx: 0.62, dy: -0.36 },
      { label: "Brim · 7 cm, flat", x: 0.12, y: 0.86, dx: -0.22, dy: 0.36 },
    ],
    fit: { scale: 1.36, x: -0.04, y: -0.44, rotate: -4 },
  },
  {
    slug: "faded-olive-dad-cap", name: "Faded Dad Cap", colour: "Washed olive", type: "Six-panel dad cap", filter: "Caps",
    material: "Garment-washed cotton twill, brass buckle", price: 2600, crown: 11, brim: 7,
    sizes: ["One size"], sizeNote: "Adjustable 54–61 cm, brass buckle", note: "Sun-faded and frayed at the brim, soft from the first wear.",
    callouts: [
      { label: "Crown · 11 cm", x: 0.5, y: 0.1, dx: -0.55, dy: -0.18 },
      { label: "Eyelets · stitched", x: 0.66, y: 0.3, dx: 0.62, dy: -0.36 },
      { label: "Brim · 7 cm, frayed", x: 0.12, y: 0.86, dx: -0.22, dy: 0.36 },
    ],
    fit: { scale: 1.34, x: -0.04, y: -0.44, rotate: -4 },
  },
  {
    slug: "graffiti-trucker", name: "Graffiti Trucker", colour: "White, spray-paint graffiti", type: "Trucker cap", filter: "Caps",
    material: "Foam front, nylon mesh back", price: 2800, crown: 11, brim: 7,
    sizes: ["One size"], sizeNote: "Snapback, fits 55–61 cm", note: "Sprayed by hand. Drips and overspray are part of it.",
    callouts: [
      { label: "Crown · 11 cm", x: 0.45, y: 0.08, dx: -0.55, dy: -0.18 },
      { label: "Mesh · nylon", x: 0.86, y: 0.36, dx: 0.62, dy: -0.36 },
      { label: "Brim · 7 cm, flat", x: 0.12, y: 0.86, dx: -0.22, dy: 0.36 },
    ],
    fit: { scale: 1.34, x: -0.04, y: -0.44, rotate: -3 },
  },
  {
    slug: "stencil-snapback", name: "Stencil Snapback", colour: "Black, white stencil", type: "Snapback", filter: "Caps",
    material: "Cotton twill, spray stencil", price: 2900, crown: 12, brim: 7,
    sizes: ["One size"], sizeNote: "Snapback, fits 55–61 cm", note: "Green undervisor, sprayed shapes, no two alike.",
    callouts: [
      { label: "Crown · 12 cm", x: 0.5, y: 0.08, dx: -0.55, dy: -0.18 },
      { label: "Stencil · spray", x: 0.6, y: 0.4, dx: 0.62, dy: -0.36 },
      { label: "Undervisor · green", x: 0.18, y: 0.9, dx: -0.22, dy: 0.36 },
    ],
    fit: { scale: 1.36, x: -0.04, y: -0.44, rotate: -4 },
  },
  {
    slug: "patchwork-cap", name: "Patchwork Cap", colour: "Denim, plaid and cord", type: "Six-panel cap", filter: "Caps",
    material: "Denim, cotton flannel, corduroy", price: 3400, crown: 11, brim: 7,
    sizes: ["One size"], sizeNote: "Adjustable 54–60 cm", note: "Pieced from offcuts, so each one is a little different.",
    callouts: [
      { label: "Crown · 11 cm", x: 0.48, y: 0.08, dx: -0.55, dy: -0.18 },
      { label: "Panels · six fabrics", x: 0.7, y: 0.35, dx: 0.62, dy: -0.36 },
      { label: "Brim · 7 cm, denim", x: 0.12, y: 0.88, dx: -0.22, dy: 0.36 },
    ],
    fit: { scale: 1.3, x: -0.04, y: -0.44, rotate: -3 },
  },
  {
    slug: "splatter-bucket", name: "Splatter Bucket", colour: "Black, neon splatter", type: "Bucket hat", filter: "Buckets",
    material: "Heavy cotton canvas, acrylic paint", price: 3200, crown: 8, brim: 6,
    sizes: ["S", "M", "L", "XL"], sizeNote: "Sized. Measure your head first.", note: "Raw edge on the brim, paint on everything.",
    callouts: [],
  },
  {
    slug: "faux-fur-bucket", name: "Faux-Fur Bucket", colour: "Lilac", type: "Bucket hat", filter: "Buckets",
    material: "Faux fur, cotton lining", price: 3800, crown: 9, brim: 6,
    sizes: ["S", "M", "L", "XL"], sizeNote: "Sized. Measure your head first.", note: "Soft, shaggy and loud in the best way.",
    callouts: [],
  },
  {
    slug: "sun-visor", name: "Checker Visor", colour: "Sun yellow, checker edge", type: "Visor", filter: "Visors",
    material: "Cotton terry, elastic back", price: 2200, crown: 0, brim: 7.5,
    sizes: ["One size"], sizeNote: "Elastic back, fits 54–60 cm", note: "Terry towelling takes the sweat on hot days.",
    callouts: [],
  },
  {
    slug: "fisherman-cap", name: "Fisherman Cap", colour: "Forest green", type: "Fisherman cap", filter: "Fisherman",
    material: "Boiled wool, cotton cord, brass buttons", price: 3400, crown: 7, brim: 5,
    sizes: ["S", "M", "L", "XL"], sizeNote: "Sized. Measure your head first.", note: "Stiff black peak, cream cord, warm for cold mornings.",
    callouts: [],
  },
];

const img = images as unknown as { hats: Record<string, ImageEntry>; sides: Record<string, ImageEntry> };
const pal = palette as unknown as Record<string, Palette>;

export const products: Product[] = base.map((p) => ({
  ...p,
  image: img.hats[p.slug],
  side: img.sides[p.slug],
  palette: pal[p.slug],
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Hats the hero can crown with, in rotation order (each reload shows the next one). */
/** (Only hats with a worn portrait in assets-src/portrait/worn/ can crown; see docs/REBRAND.md.) */
export const crowningOrder = ["corduroy-camp-cap", "flame-fitted", "faded-olive-dad-cap", "graffiti-trucker", "patchwork-cap"];

/** The four Colour Rooms and their lines. */
export const rooms = [
  { slug: "corduroy-camp-cap", line: "The red earth of a Kiambu road after rain." },
  { slug: "faux-fur-bucket", line: "Nairobi in November, when the streets turn purple." },
  { slug: "fisherman-cap", line: "Forest shade at noon." },
  { slug: "flame-fitted", line: "The sky just before the long rains." },
];

export const nightHat = "stencil-snapback";
/** The worn portrait on the home page's link preview (WhatsApp, iMessage, social); must be in crowningOrder. */
export const shareHat = "flame-fitted";
export const anatomyHat = "faded-olive-dad-cap";

export const worn = [
  { slug: "biashara-street", caption: "Biashara Street, 9:40", hat: "graffiti-trucker", alt: "A woman with long braids walks down Biashara Street wearing the Graffiti Trucker." },
  { slug: "kenyatta-avenue", caption: "Kenyatta Avenue, after work", hat: "corduroy-camp-cap", alt: "A man in a rolled-sleeve shirt waits at a crossing on Kenyatta Avenue in the Corduroy Camp Cap." },
  { slug: "ngong-road", caption: "Ngong Road, Saturday", hat: "faux-fur-bucket", alt: "A woman laughs as she passes a fruit stall on Ngong Road, wearing the lilac Faux-Fur Bucket." },
  { slug: "westlands", caption: "Westlands, first rain", hat: "splatter-bucket", alt: "A man looks up into the first rain in Westlands, wearing the Splatter Bucket." },
  { slug: "uhuru-park", caption: "Uhuru Park, late light", hat: "flame-fitted", alt: "A man sits on the grass in Uhuru Park in the Flame Fitted, the skyline behind him." },
  { slug: "kilimani", caption: "Kilimani, Sunday", hat: "patchwork-cap", alt: "A woman with a cup of tea sits on apartment steps in Kilimani wearing the Patchwork Cap." },
];
