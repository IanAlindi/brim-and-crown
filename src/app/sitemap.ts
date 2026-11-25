import type { MetadataRoute } from "next";
import { products } from "@content/products";
import { brand } from "@/brand/brand.config";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || `https://${brand.domain}`;
  return [{ url: base }, { url: `${base}/fit` }, ...products.map((p) => ({ url: `${base}/hats/${p.slug}` }))];
}
