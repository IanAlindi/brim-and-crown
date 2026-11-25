"use client";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brand } from "@/brand/brand.config";
import type { Product } from "@content/products";
import { Picture } from "../HatImage";
import { focusHat, releaseHat } from "@/motion/room";
import { usePrefs } from "@/motion/prefs";
import { sound } from "@/sound/engine";

gsap.registerPlugin(ScrollTrigger);

type Variant = { w: number; h: number; avif: string; webp: string };
type Portrait = {
  width: number; height: number; variants: Variant[];
  head: { top: number; left: number; right: number; cx: number };
  /** the same man actually wearing each hat, aligned to the base portrait, with the hat's measured box */
  worn?: Record<string, { variants: Variant[]; hatBox: { l: number; t: number; w: number; h: number }; cut?: Variant[] }>;
};

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The Crowning. Desktop: pinned for 220vh; the hat descends and turns, scrubbed by scroll, and lands at 70%.
 * On contact: thup (if sound is on), the room bleeds to the hat's tint, the split headline relaxes, callouts draw.
 * What falls is the cap cut out of a photo of the same man wearing it (scripts/frames.ts aligns the photos and cuts
 * the cap with a segmentation mask), so it lands pixel for pixel where the cap sits in that photo. On contact the
 * worn photo fades in underneath (head shape, hairline, the brim's shadow on his brow), then the cut-out steps aside.
 */
export function Hero({ hats: all, portrait }: { hats: Product[]; portrait: Portrait }) {
  const hats = all.filter((h) => portrait.worn?.[h.slug]);
  const [i, setI] = useState(0);
  const [landed, setLanded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const hatEl = useRef<HTMLDivElement>(null);
  const { ready, reduced } = usePrefs();
  const hat = hats[i];

  // each reload crowns the next hat in the rotation
  useIso(() => {
    try {
      const prev = localStorage.getItem("bc-crown");
      const n = prev === null ? 0 : (Number(prev) + 1) % hats.length || 0;
      localStorage.setItem("bc-crown", String(n));
      setI(Number.isFinite(n) ? n : 0);
    } catch { /* keep the first hat */ }
  }, [hats.length]);

  useEffect(() => {
    if (!ready) return;
    const el = stage.current, h = hatEl.current, turn = h?.querySelector<HTMLElement>(".hero-hat-turn");
    if (!el || !h || !turn) return;
    const land = (on: boolean) => {
      setLanded((was) => {
        if (was === on) return was;
        if (on) { focusHat("hero", hat.palette.hue, hat.palette.tintC); sound.thup(); } else releaseHat("hero");
        return on;
      });
    };
    if (reduced) { land(true); return; }
    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (ctx) => {
      const isDesktop = ctx.conditions?.desktop;
      // start fully above the screen whatever its height: lift the hat by its distance from the top of the stage,
      // plus its own height with room for the tilt (a multiple of its height alone left it showing on short screens)
      const startY = () => -(h.offsetTop + h.offsetHeight * 1.4 + 40);
      gsap.set(h, { y: startY });
      gsap.set(turn, { rotation: -22, rotationY: 38, scale: 1.05, transformPerspective: 900 });
      // landing follows the smoothed playhead, not the raw scroll position, so the worn photo never appears early
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: isDesktop ? "+=120%" : "+=90%", pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
        onUpdate: () => land(tl.time() >= 0.699),
      });
      tl.fromTo(h, { y: startY }, { y: 0, ease: "power1.out", duration: 0.7 }, 0).to(turn, { rotation: 0, rotationY: 0, scale: 1, ease: "power1.out", duration: 0.7 }, 0).to({}, { duration: 0.3 });
      return () => { tl.scrollTrigger?.kill(); tl.kill(); };
    });
    return () => { mm.revert(); releaseHat("hero"); };
  }, [ready, reduced, hat]);

  const worn = portrait.worn![hat.slug];
  const cut = worn.cut?.length
    ? { width: Math.round(worn.hatBox.w * portrait.width), height: Math.round(worn.hatBox.h * portrait.height), variants: worn.cut }
    : hat.image;
  const ar = cut.height / cut.width;
  const vars = {
    "--p-ar": portrait.width / portrait.height,
    "--hb-l": worn.hatBox.l,
    "--hb-t": worn.hatBox.t,
    "--hb-w": worn.hatBox.w,
    "--hb-h": worn.hatBox.h,
    "--hat-ar": ar,
  } as CSSProperties;

  return (
    <section aria-label="Every head deserves a crown" className={`hero ${landed ? "is-landed" : ""}`} style={vars}>
      <div ref={stage} className="hero-stage">
        <div className="hero-portrait">
          <Picture entry={portrait} alt="" sizes="(min-width: 768px) 62vh, 100vw" priority />
          <div className="hero-worn">
            <Picture entry={{ width: portrait.width, height: portrait.height, variants: worn.variants }} alt={`A young man wearing the ${hat.name}`} sizes="(min-width: 768px) 62vh, 100vw" priority />
          </div>
        </div>

        <div ref={hatEl} className="hero-hat">
          <div className="hero-hat-turn">
            <Picture entry={cut} alt={`${hat.name}, ${hat.colour.toLowerCase()}`} sizes="(min-width: 768px) 30vw, 60vw" priority />
          </div>
          <svg className="hero-callouts" viewBox={`0 0 100 ${100 * ar}`} aria-hidden>
            {hat.callouts.map((c, k) => {
              const x2 = (c.x + c.dx) * 100, y2 = (c.y * ar + c.dy) * 100;
              return <polyline key={k} pathLength={1} points={`${c.x * 100},${c.y * 100 * ar} ${x2},${y2} ${x2 + (c.dx < 0 ? -12 : 12)},${y2}`} style={{ transitionDelay: `${k * 60}ms` }} />;
            })}
          </svg>
          {hat.callouts.map((c, k) => {
            const x2 = (c.x + c.dx) * 100 + (c.dx < 0 ? -12 : 12), y2 = (c.y + c.dy / ar) * 100;
            return (
              <span key={k} className={`hero-label t-label ${c.dx < 0 ? "is-left" : ""}`} style={{ left: `${x2}%`, top: `${y2}%`, transitionDelay: `${300 + k * 60}ms` }}>
                {c.label}
              </span>
            );
          })}
        </div>

        <h1 className="hero-headline t-hero" aria-label={brand.tagline}>
          <span className="hero-left" aria-hidden>{brand.headline.left.map((l) => <span key={l} className="hero-line">{l}</span>)}</span>
          <span className="hero-right" aria-hidden>{brand.headline.right.map((l) => <span key={l} className="hero-line">{l}</span>)}</span>
        </h1>

        <div className="hero-foot wrap is-desktop">
          <p className="t-serif hero-sub">{brand.sub}</p>
          <p className="hero-actions">
            <a className="link" href="#wall">Shop the crowns</a>
            <a className="link" href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`Hi ${brand.name}, I'd like to order a hat.`)}`} target="_blank" rel="noopener">Order on WhatsApp</a>
          </p>
        </div>
      </div>
      <div className="hero-foot wrap is-mobile">
        <p className="t-serif hero-sub">{brand.sub}</p>
        <p className="hero-actions">
          <a className="link" href="#wall">Shop the crowns</a>
          <a className="link" href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`Hi ${brand.name}, I'd like to order a hat.`)}`} target="_blank" rel="noopener">Order on WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
