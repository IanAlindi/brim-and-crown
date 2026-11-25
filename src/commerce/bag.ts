"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type BagItem = { slug: string; size: string; qty: number };

type Bag = {
  items: BagItem[];
  open: boolean;
  add: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

/** localStorage can throw (private mode, blocked storage): fall back to memory so the bag still works. */
const safeStorage = createJSONStorage(() => {
  try { localStorage.setItem("bc-test", "1"); localStorage.removeItem("bc-test"); return localStorage; }
  catch { const m = new Map<string, string>(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) }; }
});

export const useBag = create<Bag>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      add: (slug, size) => set((s) => {
        const found = s.items.find((i) => i.slug === slug && i.size === size);
        const items = found ? s.items.map((i) => (i === found ? { ...i, qty: Math.min(9, i.qty + 1) } : i)) : [...s.items, { slug, size, qty: 1 }];
        return { items, open: true };
      }),
      setQty: (slug, size, qty) => set((s) => ({ items: s.items.map((i) => (i.slug === slug && i.size === size ? { ...i, qty: Math.max(1, Math.min(9, qty)) } : i)) })),
      remove: (slug, size) => set((s) => ({ items: s.items.filter((i) => !(i.slug === slug && i.size === size)) })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ open }),
    }),
    { name: "bc-bag", storage: safeStorage, partialize: (s) => ({ items: s.items }) },
  ),
);

export const bagCount = (items: BagItem[]) => items.reduce((n, i) => n + i.qty, 0);
