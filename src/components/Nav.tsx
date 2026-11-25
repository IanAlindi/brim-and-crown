"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brand } from "@/brand/brand.config";
import { useBag, bagCount } from "@/commerce/bag";
import { usePrefs } from "@/motion/prefs";

export function Nav() {
  const items = useBag((s) => s.items);
  const setOpen = useBag((s) => s.setOpen);
  const { sound, setSound, saveData } = usePrefs();
  const [solid, setSolid] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const count = mounted ? bagCount(items) : 0;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-[450ms]"
      style={{ height: "var(--nav-h)", background: solid ? "color-mix(in oklch, var(--room) 92%, transparent)" : "transparent", boxShadow: solid ? "0 1px 0 var(--hairline)" : "none", backdropFilter: solid ? "blur(6px)" : "none" }}
    >
      <nav aria-label="Main" className="wrap flex h-full items-center justify-between gap-4 text-[14px] md:text-[15px]">
        <Link href="/" className="whitespace-nowrap text-[15px] font-[720] tracking-[.02em] no-underline md:text-[18px]" style={{ fontStretch: "104%" }}>
          {brand.wordmark}
        </Link>
        <ul className="m-0 flex list-none items-center gap-4 p-0 md:gap-8">
          <li><Link href="/#wall" className="link">Shop</Link></li>
          <li className="hidden sm:block"><Link href="/fit" className="link">Fit guide</Link></li>
          {!saveData && (
            <li>
              <button type="button" className="link cursor-pointer border-0 bg-transparent p-0" aria-pressed={sound} onClick={() => setSound(!sound)}>
                Sound<span className="sr-only"> {sound ? "on" : "off"}</span><span aria-hidden className="t-soft"> {sound ? "on" : "off"}</span>
              </button>
            </li>
          )}
          <li>
            <button type="button" className="link tnum cursor-pointer border-0 bg-transparent p-0" onClick={() => setOpen(true)} aria-haspopup="dialog">
              Bag ({count})
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
