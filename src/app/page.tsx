import images from "@content/images.generated.json";
import { products, getProduct, crowningOrder, rooms, nightHat, anatomyHat } from "@content/products";
import { Hero } from "@/components/sections/Hero";
import { Preloader } from "@/components/sections/Preloader";
import { Manifesto } from "@/components/sections/Manifesto";
import { Anatomy } from "@/components/sections/Anatomy";
import { HatWall } from "@/components/sections/HatWall";
import { ColourRooms } from "@/components/sections/ColourRooms";
import { Worn } from "@/components/sections/Worn";
import { NightRoom } from "@/components/sections/NightRoom";
import { FitGuide } from "@/components/sections/FitGuide";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { brand } from "@/brand/brand.config";

type PortraitEntry = Parameters<typeof Hero>[0]["portrait"];

export default function Home() {
  const portrait = (images as unknown as { portrait: PortraitEntry }).portrait;
  const crowns = crowningOrder.map((s) => getProduct(s)!).filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: brand.name,
    description: brand.description,
    telephone: brand.phone,
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    currenciesAccepted: brand.currency,
    paymentAccepted: "M-PESA",
  };
  return (
    <>
      <Preloader />
      <Hero hats={crowns} portrait={portrait} />
      <Manifesto />
      <Anatomy hat={getProduct(anatomyHat)!} />
      <HatWall products={products} />
      <ColourRooms rooms={rooms.map((r) => ({ p: getProduct(r.slug)!, line: r.line }))} />
      <Worn />
      <NightRoom p={getProduct(nightHat)!} />
      <FitGuide />
      <HowToOrder />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
