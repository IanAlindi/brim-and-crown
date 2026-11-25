"use client";
/**
 * The one source of truth for the room colour (Law 2). Sections call focusHat(hue, chroma) / releaseHat().
 * The room is three registered numbers on <html>; CSS transitions them over 900 ms.
 * From paper, the hue snaps first (invisible at chroma .004) so a bleed only changes lightness and chroma.
 */
const PAPER = { l: 0.885, c: 0.004 };
const TINT_L = 0.9;
let current: { h: number; tinted: boolean } = { h: 250, tinted: false };
let owner: string | null = null;
let releaseTimer: ReturnType<typeof setTimeout> | undefined;

const root = () => document.documentElement;
const set = (l: number, c: number, h: number) => {
  const s = root().style;
  s.setProperty("--room-l", String(l));
  s.setProperty("--room-c", String(c));
  s.setProperty("--room-h", String(h));
};

/** Take the hue the short way round the circle from the current one. */
const near = (from: number, to: number) => {
  let t = to;
  while (t - from > 180) t -= 360;
  while (from - t > 180) t += 360;
  return t;
};

export function focusHat(id: string, hue: number, chroma = 0.035) {
  if (typeof document === "undefined") return;
  clearTimeout(releaseTimer);
  owner = id;
  const h = near(current.h, hue);
  if (!current.tinted) {
    // snap hue at paper chroma (no visible change), then bleed L and C
    root().classList.add("room-snap");
    set(PAPER.l, PAPER.c, h);
    void root().offsetWidth;
    root().classList.remove("room-snap");
  }
  set(TINT_L, chroma, h);
  current = { h, tinted: true };
  root().dataset.room = id;
}

export function releaseHat(id?: string, delay = 0) {
  if (typeof document === "undefined") return;
  if (id && owner && id !== owner) return;
  clearTimeout(releaseTimer);
  const go = () => {
    owner = null;
    set(PAPER.l, PAPER.c, current.h);
    current = { ...current, tinted: false };
    delete root().dataset.room;
  };
  if (delay) releaseTimer = setTimeout(go, delay); else go();
}

/** Scroll-scrubbed rooms write the numbers directly with transitions off. */
export function scrubRoom(l: number, c: number, h: number) {
  root().classList.add("room-scrub");
  set(l, c, h);
  current = { h, tinted: c > 0.01 };
}
export function endScrub() { root().classList.remove("room-scrub"); }

export const roomState = () => ({ ...current, owner });
export { near as nearHue };
