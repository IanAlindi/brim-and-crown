"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefs } from "@/motion/prefs";
import { Stitch } from "../Stitch";

gsap.registerPlugin(ScrollTrigger);

export const MANIFESTO =
  "A hat is the first thing people notice and the last thing you put on. We pick every hat on this wall ourselves, for its cloth, its shape and the way it sits.";

/** Lines reveal as they reach the reading line, entering condensed (75%) and relaxing to 100%, like fabric settling. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { ready, reduced } = usePrefs();
  useEffect(() => {
    if (!ready || reduced || !ref.current) return;
    let split: { lines: Element[]; revert: () => void } | null = null;
    let alive = true;
    const triggers: ScrollTrigger[] = [];
    Promise.all([document.fonts.ready, import("gsap/SplitText")]).then(([, { SplitText }]) => {
      if (!ref.current || !alive) return;
      gsap.registerPlugin(SplitText);
      split = new SplitText(ref.current, { type: "lines", linesClass: "m-line", mask: "lines" });
      split.lines.forEach((line) => {
        line.classList.add("is-pre");
        triggers.push(ScrollTrigger.create({ trigger: line, start: "top 78%", once: true, onEnter: () => line.classList.remove("is-pre") }));
      });
    });
    return () => { alive = false; triggers.forEach((t) => t.kill()); split?.revert(); };
  }, [ready, reduced]);

  return (
    <section className="section manifesto" aria-label="Why this shop">
      <Stitch />
      <div className="wrap grid12">
        <p ref={ref} className="t-manifesto m-0 col-span-4 md:col-span-8 md:col-start-3">{MANIFESTO}</p>
      </div>
    </section>
  );
}
