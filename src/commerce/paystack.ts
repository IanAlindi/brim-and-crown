import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { brand } from "@/brand/brand.config";
import { getProduct } from "@content/products";
import { normalizeKenyanPhone } from "./phone";
import type { PayStatus } from "./payments";

/**
 * Paystack adapter (M-PESA STK push in Kenya via the Charge API). Server-only: the secret key never reaches the client.
 * Enabled when PAYSTACK_SECRET_KEY is set. Use test keys until the client's account is live.
 */
const API = "https://api.paystack.co";
const secret = () => process.env.PAYSTACK_SECRET_KEY || "";
export const paystackEnabled = () => secret().length > 0;

export const orderSchema = z.object({
  reference: z.string().regex(/^BC-[A-Z0-9-]{4,40}$/),
  phone: z.string(),
  email: z.string().optional(),
  zone: z.string(),
  items: z.array(z.object({ slug: z.string(), size: z.string(), qty: z.number().int().min(1).max(9) })).min(1).max(20),
});

/** The amount is always computed on the server from the catalogue, never taken from the browser. */
export function priceOrder(o: z.infer<typeof orderSchema>) {
  const zone = brand.delivery.find((d) => d.id === o.zone);
  if (!zone) throw new Error("Unknown delivery option.");
  const subtotal = o.items.reduce((n, i) => {
    const p = getProduct(i.slug);
    if (!p) throw new Error("Unknown hat.");
    return n + p.price * i.qty;
  }, 0);
  return subtotal + zone.fee;
}

export async function initiate(o: z.infer<typeof orderSchema>) {
  const phone = normalizeKenyanPhone(o.phone);
  if (!phone) throw new Error("Use a Kenyan mobile number.");
  const amount = priceOrder(o);
  const res = await fetch(`${API}/charge`, {
    method: "POST",
    headers: { Authorization: `Bearer ${secret()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: o.email || `${phone}@customers.${brand.domain}`,
      amount: amount * 100, // lowest denomination
      currency: "KES",
      reference: o.reference,
      mobile_money: { phone: `+${phone}`, provider: "mpesa" },
      metadata: { items: o.items, zone: o.zone },
    }),
  });
  const json = await res.json();
  if (!res.ok || !json.status) throw new Error(json.message || "Paystack refused the charge.");
  return { reference: o.reference, status: "pending" as PayStatus, amount };
}

export async function verify(reference: string): Promise<PayStatus> {
  const res = await fetch(`${API}/transaction/verify/${encodeURIComponent(reference)}`, { headers: { Authorization: `Bearer ${secret()}` }, cache: "no-store" });
  const json = await res.json();
  const s = json?.data?.status;
  return s === "success" ? "success" : s === "failed" || s === "abandoned" || s === "reversed" ? "failed" : "pending";
}

/** Paystack signs webhooks with HMAC-SHA512 of the raw body using the secret key. */
export function validSignature(raw: string, signature: string | null) {
  if (!signature || !secret()) return false;
  const expected = createHmac("sha512", secret()).update(raw).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Idempotency for duplicate webhooks. In-memory for the demo; a real launch stores processed event ids
 * in the client's database (see docs/REBRAND.md, "Going live with Paystack").
 */
const processed = new Set<string>();
export function firstTime(id: string) {
  if (processed.has(id)) return false;
  processed.add(id);
  return true;
}
