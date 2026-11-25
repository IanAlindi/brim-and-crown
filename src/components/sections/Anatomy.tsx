"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@content/products";
import { Picture } from "../HatImage";
import { focusHat, releaseHat } from "@/motion/room";
import { usePrefs } from "@/motion/prefs";
import { Stitch } from "../Stitch";

gsap.registerPlugin(ScrollTrigger);

/** Part positions on the strict side view (fractions of the image box), and where each label sits. */
export const PARTS = [
  { key: "crown", label: "Crown", text: "Usually six panels, sewn so the cap sits round, not pointed.", x: 0.36, y: 0.12, lx: 0.18, ly: -0.08 },
  { key: "eyelets", label: "Eyelets", text: "Small vents, one per panel, so your head can breathe.", x: 0.47, y: 0.3, lx: 0.62, ly: -0.1 },
  { key: "button", label: "Button", text: "Covered in the same cloth, where the panels meet.", x: 0.43, y: 0.04, lx: 0.52, ly: -0.2 },
  { key: "brim", label: "Brim", text: "Flat or pre-curved. Every placard gives its depth in cm.", x: 0.86, y: 0.74, lx: 0.96, ly: 1.02 },
  { key: "sweatband", label: "Sweatband", text: "The soft band inside that keeps the shape and takes the sweat.", x: 0.42, y: 0.82, lx: 0.3, ly: 1.08 },
  { key: "strap", label: "Strap", text: "Adjustable at the back. Every placard lists the size range.", x: 0.07, y: 0.66, lx: -0.02, ly: 0.98 },
] as const;

export function Anatomy({ hat }: { hat: Product }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const section = useRef<HTMLElement>(null);
  const { ready, reduced } = usePrefs();
  const side = hat.side ?? hat.image;
  const ar = side.height / side.width;

  useEffect(() => {
    if (!ready || !section.current) return;
    const el = section.current;
    const room = ScrollTrigger.create({
      trigger: el, start: "top 55%", end: "bottom 45%",
      onToggle: (s) => { setInView(s.isActive); if (s.isActive) focusHat("anatomy", hat.palette.hue, hat.palette.tintC); else releaseHat("anatomy"); },
    });
    const mm = gsap.matchMedia();
    if (!reduced) mm.add("(min-width: 768px)", () => {
      const st = ScrollTrigger.create({
        trigger: el.querySelector(".anatomy-stage"), start: "top top", end: "+=200%", pin: true, scrub: true,
        onUpdate: (s) => setActive(Math.min(PARTS.length - 1, Math.floor(s.progress * PARTS.length))),
      });
      return () => st.kill();
    });
    return () => { room.kill(); mm.revert(); releaseHat("anatomy"); };
  }, [ready, reduced, hat]);

  return (
    <section ref={section} className="anatomy" aria-labelledby="anatomy-title">
      <Stitch />
      <div className="anatomy-stage wrap">
        <div className="grid12 h-full items-center">
          <div className="anatomy-drawing col-span-4 md:col-span-7" data-in={inView}>
            <div className="relative" style={{ aspectRatio: `${side.width} / ${side.height}` }}>
              <Picture entry={side} alt={`${hat.name} in strict side view`} sizes="(min-width: 768px) 55vw, 100vw" />
              <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 100 ${100 * ar}`} aria-hidden>
                {/* crown height and brim depth as drawing-office dimension lines */}
                <g className="dim" data-on={active === 0 || active === 2}>
                  <line x1="-4" y1={4 * ar} x2="-4" y2={82 * ar} /><line x1="-6" y1={4 * ar} x2="-2" y2={4 * ar} /><line x1="-6" y1={82 * ar} x2="-2" y2={82 * ar} />
                  <text x="-7" y={45 * ar} textAnchor="end">{hat.crown} cm</text>
                </g>
                <g className="dim" data-on={active === 3}>
                  <line x1="58" y1={96 * ar} x2="99" y2={96 * ar} /><line x1="58" y1={94 * ar} x2="58" y2={98 * ar} /><line x1="99" y1={94 * ar} x2="99" y2={98 * ar} />
                  <text x="78.5" y={101 * ar} textAnchor="middle">{hat.brim} cm</text>
                </g>
                {PARTS.map((p, k) => (
                  <g key={p.key} className="part" data-on={active === k}>
                    <circle cx={p.x * 100} cy={p.y * 100 * ar} r="1.6" className="wash" />
                    <circle cx={p.x * 100} cy={p.y * 100 * ar} r="0.5" />
                    <polyline pathLength={1} points={`${p.x * 100},${p.y * 100 * ar} ${p.lx * 100},${p.ly * 100 * ar}`} />
                    <text x={p.lx * 100} y={p.ly * 100 * ar - 1.2} textAnchor={p.lx > 0.7 ? "end" : p.lx < 0.1 ? "start" : "middle"}>{p.label.toUpperCase()}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
          <div className="anatomy-list col-span-4 md:col-span-4 md:col-start-9">
            <h2 id="anatomy-title" className="t-title m-0">Anatomy of a crown</h2>
            <p className="t-serif t-soft mt-3 text-[18px]">{hat.name}, in strict side view.</p>
            <ul className="mt-8 list-none p-0" role="list">
              {PARTS.map((p, k) => (
                <li key={p.key} style={{ borderTop: "1px solid var(--hairline)" }}>
                  <button
                    type="button" className="anatomy-part" aria-pressed={active === k}
                    onMouseEnter={() => setActive(k)} onFocus={() => setActive(k)} onClick={() => setActive(k)}
                  >
                    <span className="t-label t-deep">{p.label}</span>
                    <span className="anatomy-text">{p.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
