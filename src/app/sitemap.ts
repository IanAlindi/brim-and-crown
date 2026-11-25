import type { MetadataRoute } from "next";
import { products } from "@content/products";
import { siteUrl } from "@/brand/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl;
  return [{ url: base }, { url: `${base}/fit` }, ...products.map((p) => ({ url: `${base}/hats/${p.slug}` }))];
}
