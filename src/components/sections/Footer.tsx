import Link from "next/link";
import { brand } from "@/brand/brand.config";
import { Newsletter, StitchedWordmark } from "./FooterClient";

export function Footer() {
  const links = [
    { label: "Shop", href: "/#wall" },
    { label: "Fit guide", href: "/fit" },
    { label: "WhatsApp", href: `https://wa.me/${brand.whatsapp}` },
    { label: "Instagram", href: `https://instagram.com/${brand.instagram}` },
    { label: "Delivery & returns", href: "/#delivery" },
  ];
  return (
    <footer className="night footer" aria-label="Footer">
      <div className="wrap pt-24 pb-8">
        <div className="grid12 gap-y-12">
          <div className="col-span-4 md:col-span-5"><Newsletter /></div>
          <nav aria-label="Footer" className="col-span-4 md:col-span-6 md:col-start-7">
            <ul className="footer-links list-none p-0 m-0">
              {links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("http") ? <a href={l.href} target="_blank" rel="noopener">{l.label}<span aria-hidden> ↗</span></a> : <Link href={l.href}>{l.label}</Link>}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div id="delivery" className="mt-16 grid gap-6 text-[14px] md:grid-cols-3" style={{ color: "var(--night-soft)" }}>
          {brand.delivery.map((d) => <p key={d.id} className="m-0"><span style={{ color: "var(--night-ink)" }}>{d.name}.</span> {d.note}. {d.fee ? `KES ${d.fee}` : "Free"}. Returns within 7 days if unworn, tags on.</p>)}
        </div>
        <StitchedWordmark />
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-[13px]" style={{ color: "var(--night-soft)" }}>
          <span>{brand.name} {brand.disclaimer}</span>
          {brand.pitchFor && <span className="t-label">Concept for {brand.pitchFor}</span>}
        </div>
      </div>
    </footer>
  );
}
