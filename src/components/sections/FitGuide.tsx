"use client";
import { useEffect, useId, useRef, useState } from "react";
import { SIZES } from "@content/products";
import { Stitch } from "../Stitch";

export function sizeFor(cm: number) {
  if (!Number.isFinite(cm)) return null;
  return SIZES.find((s) => cm >= s.min && cm <= s.max) ?? null;
}

/** Remove the biggest doubt when buying a hat online: size. A drawn head, a tape that wraps it, one number. */
export function FitGuide({ standalone = false, compact = false, onPick }: { standalone?: boolean; compact?: boolean; onPick?: (size: string) => void }) {
  const [value, setValue] = useState("");
  const [shown, setShown] = useState<string | null>(null);
  const tape = useRef<SVGPathElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const cm = parseFloat(value.replace(",", "."));
  const size = sizeFor(cm);

  // the tape draws itself round the head when the section comes into view
  useEffect(() => {
    const el = box.current; const p = tape.current; if (!el || !p) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`; p.style.strokeDashoffset = `${len}`;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { p.style.strokeDashoffset = "0"; io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the recommendation counts up to the matching size
  useEffect(() => {
    if (!size) { setShown(null); return; }
    const target = SIZES.findIndex((s) => s.id === size.id);
    let k = 0;
    const t = setInterval(() => { setShown(SIZES[k].id); if (k >= target) clearInterval(t); k++; }, 90);
    return () => clearInterval(t);
  }, [size?.id]);

  const msg = !value ? "" : !Number.isFinite(cm) ? "Type a number in centimetres." : cm < 50 ? "That looks small for a head. Measure just above the ears." : cm > 66 ? "That looks large. Check the tape sits just above the ears." : !size ? (cm < 54 ? "Smaller than our S. Adjustable caps go down to 54 cm." : "Larger than our XL. Adjustable caps go up to 61 cm.") : "";

  return (
    <section id="fit" className={`section fit ${standalone && !compact ? "pt-[calc(var(--nav-h)+64px)]" : ""} ${compact ? "fit-compact" : ""}`} aria-labelledby="fit-title">
      {!standalone && <Stitch />}
      <div className="wrap grid12 gap-y-12">
        <div ref={box} className={compact ? "col-span-4 md:col-span-4" : "col-span-4 md:col-span-5 md:col-start-2"}>
          <svg viewBox="0 0 320 340" className="fit-head" aria-hidden>
            {/* head in profile, drawn as a single hairline */}
            <path className="fit-outline" d="M182 318 C 182 286 176 266 190 252 C 206 238 214 226 212 210 C 224 206 234 198 228 188 C 226 182 238 180 236 170 C 234 160 244 158 242 146 C 240 132 238 118 232 104 C 222 62 190 32 142 30 C 92 28 58 62 52 108 C 48 140 58 166 74 184 C 86 198 88 220 84 246 C 80 270 74 296 70 318" />
            <path className="fit-ear" d="M108 150 C 96 140 84 150 88 166 C 92 182 106 184 112 176" />
            <path ref={tape} className="fit-tape" d="M44 118 C 80 132 160 134 238 120 C 250 118 250 112 238 110 C 160 98 80 100 44 112 C 36 114 36 118 44 118 Z" />
            <text x="250" y="114" className="fit-tape-label">TAPE</text>
          </svg>
        </div>
        <div className={compact ? "col-span-4 md:col-span-8" : "col-span-4 md:col-span-5 md:col-start-8"}>
          <h2 id="fit-title" className="t-title m-0">Find your size in thirty seconds</h2>
          <ol className="mt-8 list-none p-0">
            {["Wrap a tape or a string around your head, just above the ears.", "Read the number in centimetres.", "Type it below."].map((s) => (
              <li key={s} className="py-3" style={{ borderTop: "1px solid var(--hairline)" }}>{s}</li>
            ))}
          </ol>
          <label htmlFor={id} className="t-label t-deep mt-8 block">Head size in cm</label>
          <div className="mt-2 flex items-end gap-4">
            <input
              id={id} inputMode="decimal" autoComplete="off" placeholder="57" value={value} onChange={(e) => setValue(e.target.value)}
              className="fit-input tnum" aria-describedby={`${id}-msg`}
            />
            <span className="pb-3 text-[18px]">cm</span>
          </div>
          <p id={`${id}-msg`} className="t-soft mt-2 min-h-[1.5em] text-[14px]" aria-live="polite">{msg}</p>
          <div className="fit-result" aria-live="polite">
            <span className="t-label t-deep">Your size</span>
            <span className="fit-size tnum">{shown ?? "—"}</span>
            <span className="t-serif t-soft">{size ? size.range : "S 54–55 · M 56–57 · L 58–59 · XL 60–61 cm"}</span>
            {onPick && size && <button type="button" className="btn mt-4" onClick={() => onPick(size.id)}>Use size {size.id}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
