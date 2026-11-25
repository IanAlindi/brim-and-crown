"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import type { Product } from "@content/products";
import { Picture } from "../HatImage";
import { usePrefs } from "@/motion/prefs";
import { formatMoney } from "@/commerce/money";
import { Stitch } from "../Stitch";

gsap.registerPlugin(ScrollTrigger);

/** The one dark room. Night fades in over one breath; the hat turns once, scrubbed; the thread glows in night ink. */
export function NightRoom({ p }: { p: Product }) {
  const ref = useRef<HTMLElement>(null);
  const hat = useRef<HTMLDivElement>(null);
  const { ready, reduced } = usePrefs();
  useEffect(() => {
    if (!ready || reduced || !ref.current || !hat.current) return;
    const tween = gsap.fromTo(hat.current, { rotationY: -28, rotation: -6 }, {
      rotationY: 16, rotation: 2, ease: "none", transformPerspective: 900,
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [ready, reduced]);
  return (
    <section ref={ref} className="night night-room section" aria-labelledby="night-title">
      <Stitch />
      <div className="wrap grid12 items-center gap-y-10">
        <div className="col-span-4 md:col-span-6 md:col-start-2">
          <div ref={hat} className="night-hat"><Picture entry={p.image} alt={`${p.name}, ${p.colour.toLowerCase()}`} sizes="(min-width: 768px) 45vw, 90vw" /></div>
        </div>
        <div className="col-span-4 md:col-span-4 md:col-start-9">
          <h2 id="night-title" className="t-title m-0">Midnight</h2>
          <p className="t-serif mt-4 text-[22px]" style={{ color: "var(--night-soft)" }}>A black stencil snapback for the hours after dark.</p>
          <p className="mt-8 flex items-baseline gap-6"><span className="tnum">{formatMoney(p.price)}</span><Link href={`/hats/${p.slug}`} className="link">See the {p.name}</Link></p>
        </div>
      </div>
    </section>
  );
}
