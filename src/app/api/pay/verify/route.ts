import { NextResponse } from "next/server";
import { paystackEnabled, verify } from "@/commerce/paystack";

export async function GET(req: Request) {
  if (!paystackEnabled()) return NextResponse.json({ error: "Paystack is not configured." }, { status: 501 });
  const reference = new URL(req.url).searchParams.get("reference") || "";
  if (!/^BC-[A-Z0-9-]{4,40}$/.test(reference)) return NextResponse.json({ error: "Bad reference." }, { status: 400 });
  return NextResponse.json({ reference, status: await verify(reference) });
}
