import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getProduct, products } from "@content/products";
import { brand } from "@/brand/brand.config";
import { asJpeg } from "@/app/_og/jpeg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";
export const alt = "Hat placard";
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

/** What WhatsApp shows in a link preview: a grey placard, the hat in colour, its name and price. */
export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug)!;
  const png = await readFile(join(process.cwd(), "public", "products", p.slug, "hat-og.png"));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  return asJpeg(new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#d7d9dc", color: "#131519", padding: 56 }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: p.palette.tint }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={480} height={Math.round((480 * p.image.height) / p.image.width)} alt="" />
        </div>
        <div style={{ width: 420, display: "flex", flexDirection: "column", justifyContent: "space-between", paddingLeft: 48 }}>
          <div style={{ fontSize: 22, letterSpacing: 3, fontWeight: 700 }}>{brand.wordmark}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 58, lineHeight: 1.05, fontWeight: 700 }}>{p.name}</div>
            <div style={{ fontSize: 26, color: "#4d5054", marginTop: 12 }}>{p.colour}</div>
            <div style={{ height: 1, background: "rgba(19,21,25,.25)", margin: "28px 0" }} />
            <div style={{ fontSize: 22, color: "#4d5054" }}>{`${p.type} · ${p.material}`}</div>
            <div style={{ fontSize: 40, fontWeight: 700, marginTop: 20 }}>{`KES ${p.price.toLocaleString("en-KE")}`}</div>
          </div>
          <div style={{ fontSize: 20, color: p.palette.deep }}>Pay with M-PESA · Order on WhatsApp</div>
        </div>
      </div>
    ),
    size,
  ));
}
