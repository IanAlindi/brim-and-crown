import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getProduct, shareHat } from "@content/products";
import { brand } from "@/brand/brand.config";
import { asJpeg } from "@/app/_og/jpeg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";
export const alt = `${brand.name}: ${brand.tagline}`;

/**
 * The home page's link preview: the hero's resting frame as a card. The room is the shared hat's tint, the man is
 * grey and only his cap is in colour (Law 1), the headline sits beside him. Pages without their own card inherit it.
 */
export default async function Og() {
  const hat = getProduct(shareHat)!;
  const png = await readFile(join(process.cwd(), "public", "portrait", `og-${hat.slug}.png`));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  const { tint, ink, soft, deep } = hat.palette;
  return asJpeg(new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: tint, color: ink, position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={560} height={Math.round((560 * 1413) / 1352)} alt="" style={{ position: "absolute", left: 40, bottom: -24 }} />
        <div style={{ position: "absolute", left: 640, top: 56, right: 56, bottom: 56, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: 24, letterSpacing: 4, fontWeight: 700 }}>{brand.wordmark}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1, fontWeight: 700, letterSpacing: -2 }}>
              <span>{brand.headline.left.join(" ")}</span>
              {brand.headline.right.map((l) => <span key={l}>{l}</span>)}
            </div>
            <div style={{ fontSize: 26, lineHeight: 1.35, color: soft, marginTop: 28, maxWidth: 440 }}>{brand.sub}</div>
          </div>
          <div style={{ fontSize: 22, color: deep }}>Pay with M-PESA · Order on WhatsApp</div>
        </div>
      </div>
    ),
    size,
  ));
}
