"use client";
/**
 * Same-document View Transition from the Wall into a product page: the hat image keeps its
 * view-transition-name on both sides and morphs. Falls back to a plain navigation when the API is missing.
 */
type Router = { push: (href: string, opts?: { scroll?: boolean }) => void };

export function navigateWithHat(router: Router, href: string, slug: string, source?: HTMLElement | null) {
  const doc = document as Document & { startViewTransition?: (cb: () => Promise<void> | void) => unknown };
  const reduced = document.documentElement.dataset.motion === "reduced";
  if (!doc.startViewTransition || reduced) { router.push(href); return; }
  if (source) source.style.viewTransitionName = `hat-${slug}`;
  doc.startViewTransition(async () => {
    if (source) source.style.viewTransitionName = "";
    router.push(href);
    const t0 = performance.now();
    await new Promise<void>((resolve) => {
      const check = () => {
        const ready = location.pathname === href && document.querySelector(`[data-vt="${slug}"]`);
        // setTimeout, not requestAnimationFrame: Chrome suspends rAF while a view transition's update callback runs
        if (ready || performance.now() - t0 > 1500) resolve(); else setTimeout(check, 16);
      };
      check();
    });
    window.scrollTo(0, 0);
  });
}
