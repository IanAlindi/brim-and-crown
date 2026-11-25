"use client";
import { create } from "zustand";

type Prefs = {
  ready: boolean;
  reduced: boolean;
  saveData: boolean;
  sound: boolean;
  record: null | "reel" | "feed";
  init: () => void;
  setSound: (on: boolean) => void;
};

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };

export const usePrefs = create<Prefs>((set) => ({
  ready: false,
  reduced: false,
  saveData: false,
  sound: false,
  record: null,
  init: () => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(location.search);
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || q.has("reduced");
    const saveData = !!nav.connection?.saveData || matchMedia("(prefers-reduced-data: reduce)").matches || q.has("savedata");
    const record = q.get("record") === "1" ? (q.get("format") === "feed" ? "feed" : "reel") : null;
    set({ ready: true, reduced, saveData, record, sound: !saveData && read("bc-sound") === "on" });
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    if (saveData) document.documentElement.dataset.data = "saver";
  },
  setSound: (on) => { write("bc-sound", on ? "on" : "off"); set({ sound: on }); },
}));
