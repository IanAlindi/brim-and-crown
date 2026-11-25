"use client";
import { useEffect } from "react";
import { usePrefs } from "./prefs";

/**
 * Recording mode for Instagram: ?record=1&format=reel (1080x1920) or &format=feed (1080x1350).
 * Runs a fixed, repeatable auto-scroll with Lenis: hold 2 s, Crowning 7 s, Manifesto 3 s, Anatomy 6 s, Wall 4 s,
 * Colour Rooms 8 s, Worn 3 s, Midnight 3 s, Footer 3 s. Sets <html data-record> so the capture script knows when it ends.
 */
const STEPS: [string, number][] = [
  ["hold", 2], [".hero", 7], [".manifesto", 3], [".anatomy", 6], ["#wall", 4], [".rooms", 8], [".worn", 3], [".night-room", 3], [".footer", 3],
];

export function RecordMode() {
  const record = usePrefs((s) => s.record);
  useEffect(() => {
    if (!record) return;
    const root = document.documentElement;
    root.dataset.record = "running";
    let cancelled = false;
    const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
    (async () => {
      await wait(1.5);
      for (const [sel, secs] of STEPS) {
        if (cancelled) return;
        if (sel === "hold") { await wait(secs); continue; }
        const el = document.querySelector<HTMLElement>(sel);
        const lenis = window.bcLenis;
        if (!el || !lenis) { await wait(secs); continue; }
        // scroll to the end of each section's pinned distance so its whole choreography plays
        const spacer = el.closest(".pin-spacer") as HTMLElement | null;
        const box = (spacer ?? el).getBoundingClientRect();
        const target = window.scrollY + box.top + Math.max(0, box.height - window.innerHeight);
        lenis.scrollTo(sel === ".footer" ? document.documentElement.scrollHeight : target, { duration: secs, easing: (t: number) => t, lock: true });
        await wait(secs);
      }
      root.dataset.record = "done";
    })();
    return () => { cancelled = true; };
  }, [record]);
  return null;
}
