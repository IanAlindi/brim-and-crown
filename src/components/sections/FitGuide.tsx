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
            {/* a head in profile, facing right, in classic proportions: brow, nose base and chin a third apart, the ear
                between brow and nose base, behind the middle of the skull. One hairline for the outline, finer lines for
                the features. */}
            <path className="fit-outline" d="M198 338 C 196 312 194 292 198 274 C 202 266 210 264 218 262 C 228 260 236 254 237 244 C 238 236 232 232 230 229 C 234 226 239 222 238 217 C 237 214 233 213 233 211 C 236 208 241 205 240 200 C 239 196 236 194 234 193 C 240 192 252 190 254 184 C 255 178 250 170 245 160 C 240 150 234 142 232 136 C 236 130 238 124 237 116 C 236 96 230 74 218 58 C 200 36 174 28 148 28 C 110 28 72 50 58 88 C 48 116 50 150 62 172 C 68 194 86 206 94 220 C 100 232 100 256 98 282 C 97 302 95 322 94 338" />
            <path className="fit-detail" d="M130 198 C 130 214 132 228 140 236 C 156 250 186 258 214 262" />
            <path className="fit-detail" d="M140 140 C 132 128 116 128 112 142 C 108 156 114 174 122 188 C 126 196 134 200 138 194" />
            <path className="fit-detail" d="M132 150 C 124 146 120 154 124 164" />
            <path className="fit-detail" d="M204 139 C 212 135 222 135 230 138" />
            <path className="fit-detail" d="M210 150 C 214 147 220 147 224 150" />
            <path className="fit-detail" d="M236 187 C 240 185 244 187 244 190" />
            {/* the tape round the widest part: just above the eyebrows at the front, over the bump at the back, above the ear */}
            <path ref={tape} className="fit-tape" d="M 49.8 128 A 94 9 -7.35 0 0 236.2 104 A 94 9 -7.35 0 0 49.8 128 Z" />
            <text x="246" y="104" className="fit-tape-label">TAPE</text>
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
