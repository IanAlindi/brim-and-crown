"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@content/products";
import { FILTERS } from "@content/products";
import { Picture } from "../HatImage";
import { Placard } from "../Placard";
import { focusHat, releaseHat } from "@/motion/room";
import { Spring } from "@/motion/spring";
import { usePrefs } from "@/motion/prefs";
import { navigateWithHat } from "@/motion/viewTransition";
import { sound } from "@/sound/engine";
import { Stitch } from "../Stitch";

/** The Wall: hats hang on drawn pegs inside a hairline grid and sway on a damped spring driven by scroll speed. */
export function HatWall({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = products.filter((p) => filter === "All" || p.filter === filter);
  return (
    <section id="wall" className="section wall" aria-labelledby="wall-title">
      <Stitch />
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="wall-title" className="t-title m-0">The Wall</h2>
          <div role="group" aria-label="Filter hats" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <ul className="wall-grid mt-10" role="list">
          {shown.map((p, k) => <WallHat key={p.slug} p={p} index={k} />)}
          {Array.from({ length: (4 - (shown.length % 4)) % 4 }).map((_, k) => <li key={`e${k}`} className="wall-cell is-empty" aria-hidden />)}
        </ul>
      </div>
    </section>
  );
}

function WallHat({ p, index }: { p: Product; index: number }) {
  const router = useRouter();
  const hang = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const reduced = usePrefs((s) => s.reduced);
  const spring = useRef(new Spring());
  const visible = useRef(false);

  useEffect(() => {
    if (reduced || !hang.current) return;
    const el = hang.current;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; if (e.isIntersecting) loop(); });
    io.observe(el);
    let raf = 0, last = performance.now(), phase = (index % 4) * 0.7;
    const loop = () => {
      cancelAnimationFrame(raf);
      const tick = (t: number) => {
        const dt = Math.min(0.05, (t - last) / 1000); last = t; phase += dt;
        const v = window.bcLenis?.velocity ?? 0;
        const force = Math.max(-40, Math.min(40, v * 1.6)) * (index % 2 ? -1 : 1);
        const a = spring.current.step(dt, force);
        el.style.transform = `rotate(${a.toFixed(3)}deg)`;
        if (visible.current && !(spring.current.resting && Math.abs(v) < 0.05)) raf = requestAnimationFrame(tick);
        else if (visible.current) setTimeout(() => { if (visible.current) { last = performance.now(); raf = requestAnimationFrame(tick); } }, 160);
      };
      last = performance.now(); raf = requestAnimationFrame(tick);
    };
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduced, index]);

  const enter = () => { spring.current.impulse(index % 2 ? -28 : 28); focusHat(`wall-${p.slug}`, p.palette.hue, p.palette.tintC); sound.brush(); };
  const leave = () => releaseHat(`wall-${p.slug}`, 260);
  const href = `/hats/${p.slug}`;

  return (
    <li className="wall-cell">
      <a
        href={href} className="wall-link"
        onMouseEnter={enter} onMouseLeave={leave} onFocus={enter} onBlur={leave}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          navigateWithHat(router, href, p.slug, img.current?.querySelector("img"));
        }}
      >
        <svg className="wall-peg" viewBox="0 0 40 28" aria-hidden><line x1="20" y1="0" x2="20" y2="20" /><circle cx="20" cy="22" r="4" /></svg>
        <div ref={hang} className="wall-hang">
          <div ref={img} className="wall-img"><Picture entry={p.image} alt={`${p.name}, ${p.colour.toLowerCase()}`} sizes="(min-width: 768px) 22vw, 45vw" /></div>
        </div>
        <Placard p={p} compact />
      </a>
    </li>
  );
}
