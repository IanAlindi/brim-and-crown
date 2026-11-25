import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/Checkout";
import { brand } from "@/brand/brand.config";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return <Checkout provider={brand.payment.provider} />;
}
