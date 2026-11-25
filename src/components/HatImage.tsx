import type { CSSProperties } from "react";

type Entry = { width: number; height: number; variants: { w: number; h: number; avif: string; webp: string }[] };

/** Pre-encoded AVIF/WebP from scripts/frames.ts, with real width/height so nothing shifts on load. */
export function Picture({
  entry, alt, sizes, priority = false, className, style, imgStyle, vt,
}: {
  entry: Entry; alt: string; sizes: string; priority?: boolean; className?: string; style?: CSSProperties; imgStyle?: CSSProperties; vt?: string;
}) {
  const v = [...entry.variants].sort((a, b) => a.w - b.w);
  const largest = v[v.length - 1];
  return (
    <picture className={className} style={style}>
      <source type="image/avif" srcSet={v.map((x) => `${x.avif} ${x.w}w`).join(", ")} sizes={sizes} />
      <source type="image/webp" srcSet={v.map((x) => `${x.webp} ${x.w}w`).join(", ")} sizes={sizes} />
      <img
        src={largest.webp}
        width={largest.w}
        height={largest.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        data-vt={vt}
        style={{ width: "100%", height: "auto", ...imgStyle, ...(vt ? { viewTransitionName: `hat-${vt}` } : {}) }}
      />
    </picture>
  );
}
