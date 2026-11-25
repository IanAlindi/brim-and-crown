"use client";
import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePrefs } from "./prefs";

gsap.registerPlugin(ScrollTrigger);

declare global { interface Window { bcLenis?: Lenis } }

/** Lenis on desktop wheels, native momentum on touch, both driving ScrollTrigger from one ticker. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { init, ready, reduced } = usePrefs();
  useEffect(() => { init(); }, [init]);

  useEffect(() => {
    if (!ready) return;
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, syncTouch: false });
    window.bcLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onVis = () => (document.hidden ? gsap.ticker.sleep() : gsap.ticker.wake());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      gsap.ticker.remove(raf);
      document.removeEventListener("visibilitychange", onVis);
      lenis.destroy();
      delete window.bcLenis;
    };
  }, [ready, reduced]);

  return <>{children}</>;
}
