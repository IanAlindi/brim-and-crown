import { notFound } from "next/navigation";
import { preload } from "react-dom";
import type { Metadata } from "next";
import { products, getProduct, worn } from "@content/products";
import images from "@content/images.generated.json";
import { brand } from "@/brand/brand.config";
import { ProductView } from "@/components/product/ProductView";

export const dynamicParams = false;
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const description = `${p.name}: ${p.type.toLowerCase()} in ${p.colour.toLowerCase()}. ${p.material}. KES ${p.price.toLocaleString("en-KE")}. Pay with M-PESA or order on WhatsApp.`;
  return { title: p.name, description, openGraph: { title: `${p.name} · ${brand.name}`, description }, alternates: { canonical: `/hats/${p.slug}` } };
}

type Entry = { width: number; height: number; variants: { w: number; h: number; avif: string; webp: string }[] };

export default async function HatPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const v = [...p.image.variants].sort((a, b) => a.w - b.w);
  preload(v[v.length - 1].avif, { as: "image", type: "image/avif", fetchPriority: "high", imageSrcSet: v.map((x) => `${x.avif} ${x.w}w`).join(", "), imageSizes: "(min-width: 768px) 55vw, 100vw" });
  const w = worn.find((x) => x.hat === p.slug);
  const wornEntry = w ? (images as unknown as { worn: Record<string, Entry> }).worn[w.slug] : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: `${p.type} in ${p.colour.toLowerCase()}. ${p.note}`,
    image: p.image.variants[0].webp,
    color: p.colour,
    material: p.material,
    brand: { "@type": "Brand", name: brand.name },
    offers: { "@type": "Offer", price: p.price, priceCurrency: brand.currency, availability: "https://schema.org/InStock", url: `/hats/${p.slug}` },
  };
  return (
    <>
      <ProductView p={p} worn={w && wornEntry ? { entry: wornEntry, caption: w.caption, alt: w.alt } : undefined} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
