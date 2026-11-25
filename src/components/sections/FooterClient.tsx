"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brand } from "@/brand/brand.config";
import { usePrefs } from "@/motion/prefs";

gsap.registerPlugin(ScrollTrigger);

export function Newsletter() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const ok = /\S+@\S+\.\S+/.test(value) || /^(?:\+?254|0)[17]\d{8}$/.test(value.replace(/\s/g, ""));
        setState(ok ? "done" : "error");
      }}
    >
      <label htmlFor="nl" className="t-placard block">New drops, first.</label>
      <div className="mt-5 flex items-end gap-6">
        <input id="nl" value={value} onChange={(e) => { setValue(e.target.value); setState("idle"); }} placeholder="Phone or email" autoComplete="email" className="footer-input" aria-describedby="nl-msg" />
        <button type="submit" className="link cursor-pointer border-0 bg-transparent p-0 pb-2">Notify me</button>
      </div>
      <p id="nl-msg" className="mt-3 min-h-[1.5em] text-[14px]" aria-live="polite" style={{ color: "var(--night-soft)" }}>
        {state === "done" ? "You're on the list." : state === "error" ? "Use an email or a Kenyan mobile number." : ""}
      </p>
    </form>
  );
}

/** The giant wordmark sewn in running stitch; the page's thread finishes its last stitches as you reach the bottom. */
export function StitchedWordmark() {
  const mask = useRef<SVGRectElement>(null);
  const host = useRef<SVGSVGElement>(null);
  const { ready, reduced } = usePrefs();
  useEffect(() => {
    if (!ready || !mask.current || !host.current) return;
    if (reduced) { mask.current.setAttribute("width", "1000"); return; }
    const st = ScrollTrigger.create({
      trigger: host.current, start: "top 95%", end: "bottom bottom", scrub: 0.6,
      onUpdate: (s) => mask.current?.setAttribute("width", String(Math.round(1000 * Math.min(1, s.progress * 1.02)))),
    });
    return () => st.kill();
  }, [ready, reduced]);
  return (
    <svg ref={host} viewBox="0 0 1000 150" className="footer-wordmark" role="img" aria-label={brand.name}>
      <defs><mask id="wm-mask"><rect ref={mask} x="0" y="0" width="0" height="150" fill="#fff" /></mask></defs>
      <text x="500" y="122" textAnchor="middle" className="wm-guide">{brand.wordmark}</text>
      <text x="500" y="122" textAnchor="middle" className="wm-stitch" mask="url(#wm-mask)">{brand.wordmark}</text>
    </svg>
  );
}
