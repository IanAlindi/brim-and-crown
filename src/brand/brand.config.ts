/**
 * Everything a client re-skin changes lives here and in /content. See docs/REBRAND.md.
 * No brand string, colour or contact detail is hard-coded anywhere else.
 */
export const brand = {
  name: "Brim & Crown",
  wordmark: "BRIM & CROWN",
  shortName: "Brim & Crown",
  domain: "brimandcrown.example",
  tagline: "Every head deserves a crown.",
  headline: { left: ["Every", "head"], right: ["deserves", "a crown."] },
  sub: "Caps and hats, picked one at a time and delivered across Kenya.",
  description:
    "A Nairobi hat shop: caps, buckets, fitted caps, visors and fisherman caps, picked one at a time. Pay with M-PESA or order on WhatsApp.",

  // Contacts are fictional placeholders for the demo.
  whatsapp: "254700000000",
  phone: "+254 700 000 000",
  email: "hello@brimandcrown.example",
  instagram: "brimandcrown",
  address: "Shop 4, Example Arcade, Nairobi (demo address)",

  currency: "KES",
  locale: "en-KE",
  delivery: [
    { id: "nairobi", name: "Nairobi, same day", note: "Order by 2 pm", fee: 300, cutoff: "14:00", days: "Today" },
    { id: "kenya", name: "Rest of Kenya", note: "Courier to your town", fee: 450, days: "1–3 days" },
    { id: "pickup", name: "Pick up at the shop", note: "Free, ready in 2 hours", fee: 0, days: "Today" },
  ],
  payment: { provider: (process.env.PAYSTACK_SECRET_KEY ? "paystack" : "mock") as "mock" | "paystack" },

  /** Achromatic tone of the gallery: "cool" (blue-grey paper) or "warm" (stone). */
  tone: "cool" as "cool" | "warm",
  /** NEXT_PUBLIC_PITCH_FOR shows "Concept for <client>" in the footer. */
  pitchFor: process.env.NEXT_PUBLIC_PITCH_FOR || "",
  designer: "Ian Fredrick Alindi",
  disclaimer:
    "is a concept shop by Ian Fredrick Alindi. Hats are AI-generated examples; prices and delivery terms are fictional.",
} as const;

export type DeliveryZone = (typeof brand.delivery)[number];
