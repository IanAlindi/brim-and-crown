import { brand } from "./brand.config";

/**
 * The site's public address, for canonical URLs, the sitemap and link-preview images.
 * NEXT_PUBLIC_SITE_URL wins (set it at launch); on Vercel it falls back to the project's production address.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : `https://${brand.domain}`);

/** A demo deployment (on Vercel, before a real address is set) asks search engines not to index the fictional shop. */
export const isDemoDeploy = Boolean(process.env.VERCEL) && !process.env.NEXT_PUBLIC_SITE_URL;
