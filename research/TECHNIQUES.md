# TECHNIQUES — Phase 0

Eighteen techniques. Each one names its source, the law it serves, and what it costs on a mid-range Android phone
(think a 2023 Samsung A-series: 4–6 GB RAM, Mali GPU, Chrome; DevTools 4× CPU throttle as the test proxy).
Cost scale: **low** (under 1 ms a frame, no extra memory to speak of), **medium** (1–4 ms a frame or a few MB), **high** (needs a budget and a fallback).

---

### 1. Colour bleed with registered L, C and H numbers
- **What:** Register `--room-l`, `--room-c`, `--room-h` with `@property { syntax: '<number>' }` and paint `background: oklch(var(--room-l) var(--room-c) var(--room-h))`. A CSS transition on the three numbers moves the colour *through OKLCH* exactly, which a transition on a `<color>` property does not promise (browsers interpolate those in Oklab).
- **Detail that matters:** when bleeding from paper (C 0.004) to a hat, first set paper's hue to the hat's hue without a transition. At C 0.004 the hue change is invisible (paper stays achromatic, Law 1), and the bleed then changes only L and C, so it never sweeps through unrelated hues. Hat-to-hat moves take the short way round the hue circle (the focus store adds or subtracts 360).
- **Source:** [MDN @property](https://developer.mozilla.org/en-US/docs/Web/CSS/@property); [Smashing, CSS relative colour and OKLCH (Jan 2026)](https://shop.smashingmagazine.com/2026/01/smashing-animations-part-8-css-relative-colour/). Behaviour owner: Lando Norris (`screens/lando-norris/`).
- **Law:** 2_colour_bleed, 1_achromatic_world.
- **Cost:** low. One root background repaint a frame for 900 ms.

### 2. Per-hat palette derived at build time
- **What:** `scripts/palette.ts` reads each cutout with sharp, drops transparent pixels, clusters in OKLab, takes the dominant hat hue and writes swatch / tint (L .90 C .035) / deep (L .30 C .06) / ink_on_tint (L .20 C .02) / **soft_on_tint (L .43 C .02, new)**, then checks contrast.
- **Source:** [culori](https://culorijs.org/). Precedent: Lando Norris's dark chapter is the helmet's own hue at L 0.285, C 0.022.
- **Law:** 1, 2.
- **Cost:** zero at runtime (build only).

### 3. Lenis, synced to the GSAP ticker
- **What:** `lerp 0.085`, `smoothWheel: true`, `syncTouch: false`; `lenis.on('scroll', ScrollTrigger.update)`; drive `lenis.raf` from `gsap.ticker`; `lagSmoothing(0)`.
- **Source:** [lenis.dev](https://lenis.dev/) (captured in `screens/lenis/`). Detected on Outfit, Lando Norris and DICH™.
- **Law:** 3_one_breath.
- **Cost:** low on phones, because touch keeps native momentum and Lenis does no work on touch scroll.

### 4. Pinned, scrubbed choreography with ScrollTrigger
- **What:** `pin: true, scrub: true` for Crowning (220vh), Anatomy (200vh), Colour Rooms and Midnight. Set `ScrollTrigger.config({ ignoreMobileResize: true })` so the Android address bar showing and hiding does not re-measure pins mid-scroll.
- **Source:** [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Apple's AirPods page scrubs one product across a 17,834px section.
- **Law:** 3.
- **Cost:** medium. Pins are transforms; avoid layout reads inside `onUpdate`.

### 5. Canvas image-sequence scrub
- **What:** Draw preloaded `ImageBitmap`s to one canvas and redraw only when the frame index changes. Load every 4th frame first, then fill in. Size each bitmap at decode (`createImageBitmap(blob, { resizeWidth })`) to the canvas's CSS width × capped DPR.
- **Memory budget (the real risk):** 24 frames at 1080×1080 decoded = 24 × 4.7 MB ≈ 112 MB, which can crash a 4 GB phone tab. Mobile: 16 frames, DPR capped at 1.5, canvas ~585 px wide → about 1.4 MB a frame, ~22 MB total. Save-Data: 8 frames.
- **Source:** [GSAP helper: scrub through a canvas image sequence](https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub); Apple AirPods Pro (`screens/apple-airpods-pro/`).
- **Law:** 3, plus the signature move.
- **Cost:** high without the budget, medium with it.

### 6. CSS scroll-driven animations for simple reveals
- **What:** `animation-timeline: view()` for Worn-in-Nairobi parallax and clip wipes, inside `@supports (animation-timeline: view())`, with the final state as the fallback.
- **Source:** [Codrops, A practical introduction to scroll-driven animations](https://tympanus.net/codrops/?p=75216).
- **Law:** 3.
- **Cost:** low for `transform` and `opacity` (compositor). Treat `clip-path` as a repaint and keep wipes to one image at a time. The brief's Firefox version claim needs checking at build time; the `@supports` fallback covers it either way.

### 7. Lines that draw themselves (DrawSVG / stroke-dashoffset)
- **What:** Leader lines, measurements, the tape around the head in the fit guide, the preloader wordmark.
- **Source:** [Codrops, SVG drawing animation](https://tympanus.net/codrops/2013/12/30/svg-drawing-animation/); [Codrops, scroll-driven SVG map animations with GSAP (May 2026)](https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap). Live precedent: Lando Norris's signature drawn over a grey portrait as you scroll (`motion-chapter-change/f01.jpg`).
- **Law:** 4_milliners_hand.
- **Cost:** low for short paths.

### 8. The stitch thread: visible dashes plus a drawing mask
- **What:** The visible path keeps `stroke-dasharray: 7 5` for the running stitch; a second, solid path inside a `<mask>` animates `stroke-dashoffset` to reveal it.
- **Refinement (performance):** build the thread as **one SVG per section**, joined at shared anchor points, instead of one SVG the height of the document. A 15,000px-tall SVG layer is costly to rasterise on Android GPUs; per-section segments only paint when on screen and still read as one continuous thread.
- **Source:** [MDN mask](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/mask); Lando Norris's contour lines run across every section (`scroll-02.jpg`, `scroll-03.jpg`).
- **Law:** 4.
- **Cost:** medium as one tall SVG, low as segments.

### 9. Width-axis breathing on headline lines
- **What:** SplitText into lines; each line enters at `font-stretch: 75%` / weight 800 and settles to 100–110% / 700 over 1200 ms. At most three lines move at once. Put `contain: layout` on each line wrapper so the reflow stays inside it.
- **Source:** Mona Sans microsite (168 glyphs with `font-stretch` transitions, `screens/mona-sans/`); [css-irl, variable font animation with CSS](https://css-irl.info/variable-font-animation-with-css-and-splitting-js/); [Google Fonts, interactive animations with variable fonts](https://fonts.google.com/knowledge/using_variable_fonts_on_the_web/interactive_animations_with_variable_fonts).
- **Law:** 3.
- **Cost:** medium to high. Every frame re-shapes and re-lays the text. Never animate per character on phones; whole lines only.

### 10. SplitText line reveals on one curve
- **What:** Manifesto lines reveal as they cross a reading line at ~65% of the viewport, masked from below, all on `ease_soft`.
- **Source:** [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/). Owner: Lando Norris runs every transition on a single curve (`cubic-bezier(0.65,0.05,0,1)`, 750 ms).
- **Law:** 3.
- **Cost:** low (a few dozen nodes).

### 11. Damped-spring sway for hanging hats
- **What:** A tiny per-hat spring (stiffness 120, damping 14, max 6°) fed by Lenis velocity and a hover impulse; rotate around the peg point; pause with IntersectionObserver.
- **Source:** [Josh Comeau, a friendly introduction to spring physics](https://joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/); [Codrops, Elastic Grid Scroll (lag from scroll velocity)](https://tympanus.net/codrops/2025/06/03/elastic-grid-scroll-creating-lag-based-layout-animations-with-gsap-scrollsmoother/).
- **Law:** 3.
- **Cost:** low (one transform per visible hat).

### 12. Same-document View Transitions from the Wall into the product page
- **What:** Give the hat cutout a `view-transition-name` on the Wall and on `/hats/[slug]`; wrap the route change in `document.startViewTransition`. The room colour carries across because the focus store is global. Fall back to a 450 ms crossfade.
- **Source:** [Chrome, same-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/same-document); [Codrops, large image to content page transition (Flip fallback)](https://tympanus.net/codrops/?p=64266). Next.js/React support to be checked against the installed versions in Phase 1.
- **Law:** 2, 3.
- **Cost:** medium (snapshots held as textures for the transition).

### 13. Text that wraps the hat's silhouette
- **What:** In Colour Rooms the placard line floats beside the cutout with `shape-outside: url(cutout.png)`, `shape-image-threshold: 0.4`, `shape-margin: 24px`.
- **Source:** [MDN, shapes from images](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Shapes/Shapes_From_Images). The image must be same-origin or served with CORS, so cutouts stay in `/public`.
- **Law:** 5_gallery_placard.
- **Cost:** low (computed once at layout).

### 14. Static grain without a blend mode
- **What:** A 256px noise tile rendered once from an SVG `feTurbulence` into a PNG at build time, fixed over the page at 5% opacity, `pointer-events: none`.
- **Refinement:** the brief asks for `multiply`. A fixed full-screen `mix-blend-mode` layer forces the whole viewport to be re-composited on every scroll frame. Over near-grey paper, plain 5% opacity looks almost the same. Phase 1 compares the two in DevTools; we keep the cheaper one unless the difference is visible.
- **Source:** [CSS-Tricks, grainy gradients](https://css-tricks.com/grainy-gradients/).
- **Law:** 1.
- **Cost:** low without a blend mode, medium with it.

### 15. Synthesised sound, opt-in
- **What:** One `AudioContext`, created only after the visitor turns sound on. Noise buffer → band-pass `BiquadFilter` → gain envelope for the felt brush; a 90 Hz sine with a fast decay plus a noise tail for the "thup". Suspend the context when the tab is hidden.
- **Source:** [MDN, Web Audio advanced techniques](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques). Opt-in precedent: DICH™ (sound toggle top-left) and Max Mara ("Turn on audio…").
- **Law:** 3.
- **Cost:** zero until switched on; low after.

### 16. Save-Data and reduced-motion branches
- **What:** Read `navigator.connection?.saveData` and `(prefers-reduced-data: reduce)` once into the motion store; serve 8-frame sequences, no parallax, no sound. Reduced motion: final states, no pins, 200 ms colour.
- **Source:** [MDN, Save-Data](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Save-Data).
- **Law:** all (performance is part of the design).
- **Cost:** saves data and CPU.

### 17. Generated Open Graph placards
- **What:** `/hats/[slug]/opengraph-image` with `ImageResponse`: grey placard, coloured hat, name, price in KES. This is what shows in WhatsApp link previews.
- **Source:** [Next.js ImageResponse](https://nextjs.org/docs/app/api-reference/functions/image-response).
- **Law:** 5.
- **Cost:** server only.

### 18. One clip-path wipe per image, on the same curve as everything else
- **What:** Worn-in-Nairobi photos open with `clip-path: inset()` over one breath (1200 ms, `ease_soft`); never two wipes at once.
- **Source:** Lando Norris extraction: images reveal with `clip-path, transform 0.75s cubic-bezier(0.65,0.05,0,1)`.
- **Law:** 3.
- **Cost:** medium (`clip-path` animation can repaint); one at a time keeps it under budget.
