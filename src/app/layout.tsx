import type { Metadata, Viewport } from "next";
import { Mona_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import "../components/sections/hero.css";
import "../components/sections/sections.css";
import { brand } from "@/brand/brand.config";
import { siteUrl, isDemoDeploy } from "@/brand/site";
import { MotionProvider } from "@/motion/MotionProvider";
import { RecordMode } from "@/motion/RecordMode";
import { Nav } from "@/components/Nav";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/sections/Footer";

// next/font self-hosts both families at build time (served from this domain, no Google requests at runtime).
const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-newsreader", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(isDemoDeploy ? { robots: { index: false, follow: false } } : {}),
  title: { default: `${brand.name}: ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: brand.description,
  openGraph: { type: "website", siteName: brand.name, locale: "en_KE" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#d7d9dc", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" data-tone={brand.tone} className={`${mona.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <MotionProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
          <RecordMode />
        </MotionProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
