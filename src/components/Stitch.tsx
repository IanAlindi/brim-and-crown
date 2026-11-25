"use client";
import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefs } from "@/motion/prefs";
import { sound } from "@/sound/engine";

gsap.registerPlugin(ScrollTrigger);

/**
 * One segment of the running-stitch thread (Law 4). Each section carries its own segment along the left axis,
 * starting and ending at the same x, so together they read as one thread down the page (DESIGN decision 4).
 * The visible path keeps its 7/5 dashes; a solid path in a mask draws it in step with scroll.
 */
export function Stitch({ eyelet = true, sway = 0.28 }: { eyelet?: boolean; sway?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const id = useId().replace(/:/g, "");
  const reduced = usePrefs((s) => s.reduced);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = host.current?.parentElement; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "150% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = host.current; if (!el || !near) return;
    let t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(([e]) => { clearTimeout(t); t = setTimeout(() => setSize({ w: e.contentRect.width, h: e.contentRect.height }), 120); });
    ro.observe(el);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [near]);

  const { w, h } = size;
  let d = "";
  if (w && h) {
    const x = w / 2, amp = w * sway, step = 520;
    const n = Math.max(1, Math.round(h / step));
    const seg = h / n;
    d = `M ${x} 0`;
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? -1 : 1;
      d += ` C ${x + amp * s} ${i * seg + seg * 0.33}, ${x - amp * s} ${i * seg + seg * 0.66}, ${x} ${(i + 1) * seg}`;
    }
  }

  useEffect(() => {
    const p = reveal.current; const el = host.current?.parentElement;
    if (!p || !el || !d) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    if (reduced) { p.style.strokeDashoffset = "0"; return; }
    p.style.strokeDashoffset = `${len}`;
    let last = 0;
    const st = ScrollTrigger.create({
      trigger: el, start: "top 80%", end: "bottom 80%", scrub: 0.6,
      onUpdate: (self) => {
        p.style.strokeDashoffset = `${len * (1 - self.progress)}`;
        if (Math.abs(self.progress - last) > 0.01) { last = self.progress; sound.tick(); }
      },
    });
    return () => st.kill();
  }, [d, reduced]);

  return (
    <div ref={host} aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-[1]" style={{ width: "var(--margin)" }}>
      {d && (
        <svg width={w} height={h} className="block overflow-visible">
          <defs>
            <mask id={`m${id}`} maskUnits="userSpaceOnUse" x={-10} y={-10} width={w + 20} height={h + 20}>
              <path ref={reveal} d={d} fill="none" stroke="#fff" strokeWidth={6} />
            </mask>
          </defs>
          <path d={d} fill="none" stroke="var(--deep)" strokeWidth={1.3} strokeDasharray="7 5" strokeLinecap="round" mask={`url(#m${id})`} />
          {eyelet && (
            <g>
              <circle cx={w / 2} cy={0} r={5} fill="var(--room)" stroke="var(--deep)" strokeWidth={1.1} />
              <circle cx={w / 2} cy={0} r={1.8} fill="var(--deep)" />
            </g>
          )}
        </svg>
      )}
    </div>
  );
}
