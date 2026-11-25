/** Payment providers. The mock is the demo default; Paystack switches on when PAYSTACK_SECRET_KEY is set. */
export type PayStatus = "pending" | "success" | "failed";
export type Order = { reference: string; amount: number; phone: string; email?: string; items: { slug: string; size: string; qty: number }[] };

export interface PaymentProvider {
  id: "mock" | "paystack";
  initiate(order: Order): Promise<{ reference: string; status: PayStatus; message?: string }>;
  verify(reference: string): Promise<PayStatus>;
}

export const newReference = () => `BC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

/** Client-side mock: "Check your phone to approve KES {total}", waits 6 s, then succeeds. Clearly labelled demo. */
export const mockProvider: PaymentProvider = {
  id: "mock",
  async initiate(order) { return { reference: order.reference, status: "pending", message: "Demo: no money moves." }; },
  async verify() { await new Promise((r) => setTimeout(r, 6000)); return "success"; },
};
