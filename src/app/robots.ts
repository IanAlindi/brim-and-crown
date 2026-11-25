import type { MetadataRoute } from "next";
import { isDemoDeploy } from "@/brand/site";
export default function robots(): MetadataRoute.Robots {
  if (isDemoDeploy) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/checkout", "/api/", "/lab/"] }], sitemap: "/sitemap.xml" };
}
