"use client";
import { useEffect, useState } from "react";
import { brand } from "@/brand/brand.config";

/**
 * A needle stitches the wordmark (1400 ms), then the preloader leaves once fonts and the hero images are ready:
 * never sooner than 1.2 s, never later than 3.5 s. No percentage counter. Once per session.
 */
export function Preloader() {
  const [state, setState] = useState<"on" | "leaving" | "off">("on");
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("bc-pre") === "1"; sessionStorage.setItem("bc-pre", "1"); } catch {}
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced || new URLSearchParams(location.search).has("record")) { setState("off"); return; }
    window.bcLenis?.stop();
    const t0 = performance.now();
    const imgs = [...document.querySelectorAll<HTMLImageElement>(".hero img")];
    const ready = Promise.all([
      document.fonts.ready,
      ...imgs.map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; }))),
    ]);
    const max = new Promise((r) => setTimeout(r, 3500));
    Promise.race([ready, max]).then(() => {
      const wait = Math.max(0, 1200 - (performance.now() - t0));
      setTimeout(() => { setState("leaving"); setTimeout(() => { setState("off"); window.bcLenis?.start(); }, 900); }, wait);
    });
  }, []);
  if (state === "off") return null;
  return (
    <div className={`preloader ${state === "leaving" ? "is-leaving" : ""}`} aria-hidden>
      <svg viewBox="0 0 1000 140" className="preloader-mark">
        <text x="500" y="112" textAnchor="middle">{brand.wordmark}</text>
      </svg>
    </div>
  );
}
