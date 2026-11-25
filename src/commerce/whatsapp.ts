import { brand } from "@/brand/brand.config";

export type WhatsAppItem = { name: string; type: string; colour: string; size: string; qty?: number };

/** "Hi Brim & Crown, I'd like the {name} {type} in {colour}, size {size}. Delivery to: " */
export function whatsappMessage(items: WhatsAppItem[], extra = "") {
  const lines = items.map((i) => `the ${i.name} ${i.type.toLowerCase()} in ${i.colour.toLowerCase()}, size ${i.size}${i.qty && i.qty > 1 ? ` (x${i.qty})` : ""}`);
  const body = lines.length === 1 ? lines[0] : lines.map((l) => `\n- ${l}`).join("");
  return `Hi ${brand.name}, I'd like ${body}.${extra ? ` ${extra}` : ""} Delivery to: `;
}

export function whatsappLink(items: WhatsAppItem[], extra = "", number: string = brand.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(items, extra))}`;
}

export const shareLink = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
