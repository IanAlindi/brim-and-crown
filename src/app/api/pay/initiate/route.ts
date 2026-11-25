import { NextResponse } from "next/server";
import { initiate, orderSchema, paystackEnabled } from "@/commerce/paystack";

export async function POST(req: Request) {
  if (!paystackEnabled()) return NextResponse.json({ error: "Paystack is not configured; the demo uses the mock payment." }, { status: 501 });
  const parsed = orderSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid order." }, { status: 400 });
  try {
    return NextResponse.json(await initiate(parsed.data));
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Payment failed to start." }, { status: 502 });
  }
}
