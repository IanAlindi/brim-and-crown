import { NextResponse } from "next/server";
import { firstTime, validSignature, verify } from "@/commerce/paystack";

/** Paystack webhook: signature checked against the raw body; duplicates are acknowledged and ignored. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-paystack-signature"))) return new NextResponse("Invalid signature", { status: 401 });
  const event = JSON.parse(raw) as { event: string; data?: { id?: number; reference?: string } };
  const id = `${event.event}:${event.data?.id ?? event.data?.reference}`;
  if (!firstTime(id)) return NextResponse.json({ ok: true, duplicate: true });
  if (event.event === "charge.success" && event.data?.reference) {
    // Re-verify with the API before fulfilling; never trust the webhook body alone.
    const status = await verify(event.data.reference);
    if (status === "success") {
      // Fulfil here: mark the order paid in the client's store and notify the shop (e.g. a WhatsApp Business message).
    }
  }
  return NextResponse.json({ ok: true });
}
