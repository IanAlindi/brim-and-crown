import Link from "next/link";
import images from "@content/images.generated.json";
import { worn, getProduct } from "@content/products";
import { Picture } from "../HatImage";
import { Stitch } from "../Stitch";

type Entry = { width: number; height: number; variants: { w: number; h: number; avif: string; webp: string }[] };
const W = (images as unknown as { worn: Record<string, Entry> }).worn;

/** Editorial grid with varied sizes and depths. Every photo is black and white except the hat. */
const LAYOUT = [
  { col: "md:col-start-2 md:col-span-4", depth: 0.06, offset: "md:mt-0" },
  { col: "md:col-start-7 md:col-span-6", depth: -0.04, offset: "md:mt-48" },
  { col: "md:col-start-1 md:col-span-3", depth: 0.1, offset: "md:-mt-24" },
  { col: "md:col-start-5 md:col-span-4", depth: -0.08, offset: "md:mt-24" },
  { col: "md:col-start-3 md:col-span-6", depth: 0.04, offset: "md:mt-16" },
  { col: "md:col-start-10 md:col-span-3", depth: 0.12, offset: "md:-mt-40" },
];

export function Worn() {
  return (
    <section className="section worn" aria-labelledby="worn-title">
      <Stitch />
      <div className="wrap">
        <h2 id="worn-title" className="t-title m-0">Worn in Nairobi</h2>
        <div className="grid12 mt-16 gap-y-16">
          {worn.map((w, k) => {
            const p = getProduct(w.hat)!;
            const l = LAYOUT[k];
            return (
              <figure key={w.slug} className={`worn-item col-span-4 m-0 ${l.col} ${l.offset}`} style={{ ["--depth" as string]: l.depth }}>
                <div className="worn-frame"><Picture entry={W[w.slug]} alt={w.alt} sizes="(min-width: 768px) 45vw, 100vw" /></div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="t-serif text-[17px]">{w.caption}</span>
                  <Link href={`/hats/${p.slug}`} className="link text-[14px]">{p.name}</Link>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
