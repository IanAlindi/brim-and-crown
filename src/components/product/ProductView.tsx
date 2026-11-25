"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@content/products";
import { SIZES } from "@content/products";
import { Picture } from "../HatImage";
import { Placard } from "../Placard";
import { focusHat, releaseHat } from "@/motion/room";
import { useBag } from "@/commerce/bag";
import { whatsappLink } from "@/commerce/whatsapp";
import { formatMoney } from "@/commerce/money";
import { useFocusTrap } from "../BagDrawer";
import { FitGuide } from "../sections/FitGuide";

type Entry = { width: number; height: number; variants: { w: number; h: number; avif: string; webp: string }[] };

export function ProductView({ p, worn }: { p: Product; worn?: { entry: Entry; caption: string; alt: string } }) {
  const router = useRouter();
  const add = useBag((s) => s.add);
  const sized = p.sizes[0] !== "One size";
  const [size, setSize] = useState<string | null>(sized ? null : "One size");
  const [view, setView] = useState<"front" | "side" | "worn">("front");
  const [drawing, setDrawing] = useState(false);
  const [needSize, setNeedSize] = useState(false);
  const [fitOpen, setFitOpen] = useState(false);
  const fitPanel = useRef<HTMLDivElement>(null);
  useFocusTrap(fitOpen, fitPanel, () => setFitOpen(false));

  useEffect(() => { focusHat(`product-${p.slug}`, p.palette.hue, p.palette.tintC); return () => releaseHat(`product-${p.slug}`); }, [p]);

  const views = [
    { id: "front" as const, label: "Front" },
    ...(p.side ? [{ id: "side" as const, label: "Side" }] : []),
    ...(worn ? [{ id: "worn" as const, label: "Worn" }] : []),
  ];
  const ar = p.image.height / p.image.width;
  const wa = whatsappLink([{ name: p.name, type: p.type, colour: p.colour, size: size ?? "to confirm" }]);

  const addToBag = (then?: () => void) => {
    if (!size) { setNeedSize(true); document.getElementById("sizes")?.focus(); return; }
    add(p.slug, size);
    then?.();
  };

  return (
    <article className="product wrap" aria-labelledby="p-title">
      <div className="grid12 gap-y-8">
        <div className="col-span-4 md:col-span-7">
          <div className="product-viewer">
            {view === "front" && (
              <div className="relative">
                <Picture entry={p.image} alt={`${p.name}, ${p.colour.toLowerCase()}, front three-quarter view`} sizes="(min-width: 768px) 55vw, 100vw" priority vt={p.slug} />
                {drawing && p.callouts.length > 0 && (
                  <svg className="product-drawing" viewBox={`0 0 100 ${100 * ar}`} aria-hidden>
                    {p.callouts.map((c, k) => {
                      const x2 = (c.x + c.dx * 0.6) * 100, y2 = (c.y * ar + c.dy * 0.6) * 100;
                      return (
                        <g key={k}>
                          <circle cx={c.x * 100} cy={c.y * 100 * ar} r=".8" />
                          <polyline points={`${c.x * 100},${c.y * 100 * ar} ${x2},${y2}`} />
                          <text x={x2} y={y2 - 1.2} textAnchor={c.dx < 0 ? "start" : "end"}>{c.label.toUpperCase()}</text>
                        </g>
                      );
                    })}
                  </svg>
                )}
                {drawing && p.callouts.length === 0 && (
                  <svg className="product-drawing" viewBox={`0 0 100 ${100 * ar}`} aria-hidden>
                    <line x1="4" y1={96 * ar} x2="96" y2={96 * ar} /><line x1="4" y1={94 * ar} x2="4" y2={98 * ar} /><line x1="96" y1={94 * ar} x2="96" y2={98 * ar} />
                    <text x="50" y={94 * ar} textAnchor="middle">{(p.filter === "Visors" ? "PEAK " : "BRIM ") + p.brim + " CM"}</text>
                  </svg>
                )}
              </div>
            )}
            {view === "side" && p.side && <Picture entry={p.side} alt={`${p.name} in strict side view`} sizes="(min-width: 768px) 55vw, 100vw" />}
            {view === "worn" && worn && (
              <figure className="m-0"><Picture entry={worn.entry} alt={worn.alt} sizes="(min-width: 768px) 55vw, 100vw" /><figcaption className="t-serif t-soft mt-2">{worn.caption}</figcaption></figure>
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Views" className="flex gap-2">
              {views.map((v) => <button key={v.id} type="button" className="chip" aria-pressed={view === v.id} onClick={() => setView(v.id)}>{v.label}</button>)}
            </div>
            {view === "front" && <button type="button" className="chip ml-auto" aria-pressed={drawing} onClick={() => setDrawing(!drawing)}>Drawing</button>}
          </div>
        </div>

        <div className="col-span-4 md:col-span-4 md:col-start-9">
          <nav aria-label="Breadcrumb" className="t-label t-soft mb-6"><Link href="/#wall" className="link">The Wall</Link> <span aria-hidden>/</span> {p.filter}</nav>
          <h1 id="p-title" className="sr-only">{p.name}</h1>
          <Placard p={p} />
          <p className="t-soft mt-4 text-[15px]">{p.note}</p>

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <span className="t-label t-deep" id="size-label">Size</span>
              <button type="button" className="link cursor-pointer border-0 bg-transparent p-0 text-[14px]" onClick={() => setFitOpen(true)}>Find my size</button>
            </div>
            <div id="sizes" tabIndex={-1} role="radiogroup" aria-labelledby="size-label" className="mt-3 flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button key={s} type="button" role="radio" aria-checked={size === s} className="chip" onClick={() => { setSize(s); setNeedSize(false); }}>
                  {s}{s !== "One size" && <span className="sr-only"> {SIZES.find((x) => x.id === s)?.range}</span>}
                </button>
              ))}
            </div>
            <p className="mt-2 min-h-[1.4em] text-[14px]" aria-live="polite" style={{ color: "var(--deep)" }}>{needSize ? "Choose a size first. Not sure? Use Find my size." : sized && size ? SIZES.find((x) => x.id === size)?.range : ""}</p>
          </div>

          <div className="product-actions">
            <button type="button" className="btn w-full" onClick={() => addToBag()}>Add to bag <span className="tnum">{formatMoney(p.price)}</span></button>
            <button type="button" className="btn btn-ghost w-full" onClick={() => addToBag(() => { useBag.getState().setOpen(false); router.push("/checkout"); })}>Pay with M-PESA <span aria-hidden>→</span></button>
            <a href={wa} target="_blank" rel="noopener" className="btn btn-ghost w-full">Order on WhatsApp <span aria-hidden>↗</span></a>
          </div>
        </div>
      </div>

      <div className="product-sticky md:hidden" aria-hidden={false}>
        <span className="tnum font-[560]">{formatMoney(p.price)}</span>
        <button type="button" className="btn" onClick={() => addToBag()}>Add to bag</button>
      </div>

      <div aria-hidden={!fitOpen} className={`fixed inset-0 z-[85] ${fitOpen ? "" : "pointer-events-none"}`}>
        <div onClick={() => setFitOpen(false)} className="absolute inset-0 transition-opacity duration-[450ms]" style={{ background: "color-mix(in oklch, var(--ink) 30%, transparent)", opacity: fitOpen ? 1 : 0 }} />
        <div ref={fitPanel} role="dialog" aria-modal="true" aria-label="Find my size" data-lenis-prevent
          className="absolute inset-y-0 right-0 w-full max-w-[720px] overflow-y-auto transition-transform duration-[450ms]"
          style={{ background: "var(--room)", transform: fitOpen ? "none" : "translateX(100%)", transitionTimingFunction: "var(--ease-soft)" }}>
          <div className="flex justify-end px-6 pt-5"><button type="button" className="link cursor-pointer border-0 bg-transparent p-0" onClick={() => setFitOpen(false)}>Close</button></div>
          {fitOpen && <FitGuide standalone compact onPick={(id) => { if (p.sizes.includes(id as never)) { setSize(id); setNeedSize(false); } }} />}
        </div>
      </div>
    </article>
  );
}
