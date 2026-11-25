"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useBag, bagCount } from "@/commerce/bag";
import { getProduct } from "@content/products";
import { formatMoney } from "@/commerce/money";
import { whatsappLink } from "@/commerce/whatsapp";
import { Picture } from "./HatImage";

export function useFocusTrap(open: boolean, ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    const focusables = () => [...el.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')];
    setTimeout(() => focusables()[0]?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      if (e.key !== "Tab") return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    window.bcLenis?.stop();
    return () => { document.removeEventListener("keydown", onKey); window.bcLenis?.start(); prev?.focus?.(); };
  }, [open, ref, onClose]);
}

export function BagDrawer() {
  const { items, open, setOpen, setQty, remove } = useBag();
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const close = () => setOpen(false);
  useFocusTrap(open, panel, close);
  if (!mounted) return null;

  const rows = items.map((i) => ({ ...i, p: getProduct(i.slug)! })).filter((r) => r.p);
  const subtotal = rows.reduce((n, r) => n + r.p.price * r.qty, 0);
  const wa = whatsappLink(rows.map((r) => ({ name: r.p.name, type: r.p.type, colour: r.p.colour, size: r.size, qty: r.qty })));

  return (
    <div aria-hidden={!open} className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`}>
      <div onClick={close} className="absolute inset-0 transition-opacity duration-[450ms]" style={{ background: "color-mix(in oklch, var(--ink) 30%, transparent)", opacity: open ? 1 : 0 }} />
      <div
        ref={panel} role="dialog" aria-modal="true" aria-label="Your bag"
        className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col transition-transform duration-[450ms]"
        style={{ background: "var(--room)", transform: open ? "none" : "translateX(100%)", transitionTimingFunction: "var(--ease-soft)", boxShadow: "-1px 0 0 var(--hairline)" }}
      >
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid var(--hairline)" }}>
          <h2 className="t-label m-0">Your bag ({bagCount(items)})</h2>
          <button type="button" onClick={close} className="link cursor-pointer border-0 bg-transparent p-0">Close</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
          {rows.length === 0 && <p className="t-soft mt-8">Your bag is empty. The wall is a good place to start.</p>}
          {rows.map((r) => (
            <div key={r.slug + r.size} className="grid grid-cols-[88px_1fr] gap-4 py-5" style={{ borderBottom: "1px solid var(--hairline)" }}>
              <div className="grid place-items-center" style={{ background: "var(--paper-deep)" }}><Picture entry={r.p.image} alt="" sizes="88px" /></div>
              <div>
                <div className="t-placard text-[18px]">{r.p.name}</div>
                <div className="t-soft text-[14px]">{r.p.colour} · Size {r.size}</div>
                <div className="mt-3 flex items-center gap-3">
                  <button type="button" className="chip !min-w-[36px] !min-h-[36px] !p-0" aria-label={`One fewer ${r.p.name}`} onClick={() => setQty(r.slug, r.size, r.qty - 1)}>−</button>
                  <span className="tnum" aria-live="polite">{r.qty}</span>
                  <button type="button" className="chip !min-w-[36px] !min-h-[36px] !p-0" aria-label={`One more ${r.p.name}`} onClick={() => setQty(r.slug, r.size, r.qty + 1)}>+</button>
                  <span className="tnum ml-auto font-[560]">{formatMoney(r.p.price * r.qty)}</span>
                </div>
                <button type="button" onClick={() => remove(r.slug, r.size)} className="link mt-2 cursor-pointer border-0 bg-transparent p-0 text-[13px] t-soft">Remove</button>
              </div>
            </div>
          ))}
        </div>
        {rows.length > 0 && (
          <div className="px-6 py-5" style={{ borderTop: "1px solid var(--hairline)" }}>
            <div className="flex justify-between text-[15px]"><span>Subtotal</span><span className="tnum font-[560]">{formatMoney(subtotal)}</span></div>
            <p className="t-soft mt-1 text-[13px]">Delivery is added at checkout. Nairobi same day from KES 300.</p>
            <Link href="/checkout" onClick={close} className="btn mt-4 w-full">Checkout and pay with M-PESA <span aria-hidden>→</span></Link>
            <a href={wa} target="_blank" rel="noopener" className="btn btn-ghost mt-2 w-full">Order on WhatsApp <span aria-hidden>↗</span></a>
          </div>
        )}
      </div>
    </div>
  );
}
