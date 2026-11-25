"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import type { Product } from "@content/products";
import { Picture } from "../HatImage";
import { focusHat, releaseHat, scrubRoom, endScrub, nearHue } from "@/motion/room";
import { usePrefs } from "@/motion/prefs";
import { formatMoney } from "@/commerce/money";

gsap.registerPlugin(ScrollTrigger);

/**
 * The one place the whole viewport takes on colour. Desktop: a pinned horizontal track of four rooms; the room
 * colour flows through the four tints in OKLCH as the track moves. Phone: rooms stack and each bleeds in.
 * The line wraps the hat's silhouette with shape-outside, using the cut-out's alpha.
 */
export function ColourRooms({ rooms }: { rooms: { p: Product; line: string }[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pinEl = useRef<HTMLDivElement>(null);
  const { ready, reduced } = usePrefs();

  useEffect(() => {
    if (!ready || !section.current || !track.current || !pinEl.current) return;
    const el = section.current, tr = track.current, pinTarget = pinEl.current;
    const hues: number[] = [];
    rooms.forEach((r, k) => hues.push(k ? nearHue(hues[k - 1], r.p.palette.hue) : r.p.palette.hue));
    const mm = gsap.matchMedia();
    mm.add({ desk: "(min-width: 768px)", phone: "(max-width: 767px)" }, (ctx) => {
      if (ctx.conditions?.desk && !reduced) {
        const hats = tr.querySelectorAll<HTMLElement>(".room-hat");
        const tween = gsap.to(tr, {
          x: () => -(tr.scrollWidth - window.innerWidth), ease: "none",
          scrollTrigger: {
            trigger: el, start: "top top", end: () => `+=${tr.scrollWidth - window.innerWidth}`, pin: pinTarget, scrub: 1, invalidateOnRefresh: true,
            onUpdate: (s) => {
              const f = s.progress * (rooms.length - 1), k = Math.min(rooms.length - 2, Math.floor(f)), t = f - k;
              const ease = t * t * (3 - 2 * t);
              scrubRoom(0.9, 0.035, hues[k] + (hues[k + 1] - hues[k]) * ease);
              hats.forEach((h, j) => { h.style.transform = `rotate(${(f - j) * -6}deg) translateY(${(f - j) * 12}px)`; });
            },
            onEnter: () => scrubRoom(0.9, 0.035, hues[0]),
            onEnterBack: () => scrubRoom(0.9, 0.035, hues[hues.length - 1]),
            onLeave: () => { endScrub(); releaseHat(); },
            onLeaveBack: () => { endScrub(); releaseHat(); },
          },
        });
        return () => { tween.scrollTrigger?.kill(); tween.kill(); endScrub(); };
      }
      const sts = [...tr.querySelectorAll<HTMLElement>(".room")].map((r, k) =>
        ScrollTrigger.create({ trigger: r, start: "top 55%", end: "bottom 45%", onToggle: (s) => (s.isActive ? focusHat(`room-${k}`, rooms[k].p.palette.hue, 0.035) : releaseHat(`room-${k}`)) }));
      return () => sts.forEach((s) => s.kill());
    });
    return () => { mm.revert(); endScrub(); };
  }, [ready, reduced, rooms]);

  return (
    <section ref={section} className="rooms" aria-labelledby="rooms-title">
      {/* GSAP wraps the pinned element in a spacer; pinning this inner div (not the section, a direct child of
          <main>) keeps React's unmount from failing when you navigate away. */}
      <div ref={pinEl} className="rooms-pin">
      <div ref={track} className="rooms-track">
        {rooms.map(({ p, line }, k) => {
          const shape = p.image.variants.find((v) => v.w <= 640) ?? p.image.variants[0];
          return (
            <article key={p.slug} className="room" aria-label={`${p.name} room`}>
              <div className="room-inner wrap">
                {k === 0 && <h2 id="rooms-title" className="t-title room-title m-0">Colour lives in the crown.</h2>}
                <div className="room-body">
                  <div className="room-hat" style={{ shapeOutside: `url(${shape.webp})` }}>
                    <Picture entry={p.image} alt={`${p.name}, ${p.colour.toLowerCase()}`} sizes="(min-width: 768px) 40vw, 80vw" />
                  </div>
                  <p className="room-line t-serif">{line}</p>
                  <div className="room-meta">
                    <span className="swatch" style={{ background: p.palette.swatch }} aria-hidden />
                    <span className="t-label t-deep">{p.name} · {p.colour}</span>
                    <span className="tnum">{formatMoney(p.price)}</span>
                    <Link href={`/hats/${p.slug}`} className="link">See this hat</Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      </div>
    </section>
  );
}
