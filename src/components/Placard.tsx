import type { Product } from "@content/products";
import { formatMoney } from "@/commerce/money";

/** Museum wall label (Law 5): name, colour, then type · material · measurements, then price. */
export function Placard({ p, compact = false, as: Tag = "div" }: { p: Product; compact?: boolean; as?: "div" | "figcaption" }) {
  if (compact) {
    return (
      <Tag className="placard-compact">
        <span className="t-placard block" style={{ fontSize: "clamp(1.05rem, 0.95rem + 0.4vw, 1.375rem)" }}>{p.name}</span>
        <span className="mt-1 flex items-baseline justify-between gap-3 text-[14px]">
          <span className="t-soft">{p.type}</span>
          <span className="tnum font-[560]">{formatMoney(p.price)}</span>
        </span>
      </Tag>
    );
  }
  return (
    <Tag>
      <div className="t-placard" style={{ fontSize: "clamp(1.5rem, 1.2rem + 0.8vw, 2rem)" }}>{p.name}</div>
      <div className="t-serif t-soft mt-1" style={{ fontSize: 18 }}>{p.colour}</div>
      <hr className="rule my-5" />
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14px]">
        <dt className="t-label t-deep">Type</dt><dd className="m-0">{p.type}</dd>
        <dt className="t-label t-deep">Material</dt><dd className="m-0">{p.material}</dd>
        {p.crown > 0 && (<><dt className="t-label t-deep">Crown</dt><dd className="m-0 tnum">{p.crown} cm</dd></>)}
        <dt className="t-label t-deep">{p.filter === "Visors" ? "Peak" : "Brim"}</dt><dd className="m-0 tnum">{p.brim} cm</dd>
        <dt className="t-label t-deep">Size</dt><dd className="m-0">{p.sizeNote}</dd>
      </dl>
      <div className="tnum mt-5 text-[22px] font-[560]">{formatMoney(p.price)}</div>
    </Tag>
  );
}
