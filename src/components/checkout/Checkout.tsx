"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { brand } from "@/brand/brand.config";
import { useBag } from "@/commerce/bag";
import { getProduct } from "@content/products";
import { formatMoney } from "@/commerce/money";
import { kenyanPhone, formatKenyanPhone } from "@/commerce/phone";
import { mockProvider, newReference } from "@/commerce/payments";
import { shareLink } from "@/commerce/whatsapp";
import { Picture } from "../HatImage";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Tell us your name."),
  phone: kenyanPhone,
  email: z.union([z.literal(""), z.string().trim().email("Check the email address.")]),
});

type Step = "contact" | "delivery" | "payment" | "done";
type Receipt = { reference: string; total: number; delivery: string; items: { name: string; size: string; qty: number; price: number }[]; phone: string };

export function Checkout({ provider }: { provider: "mock" | "paystack" }) {
  const { items, clear } = useBag();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [step, setStep] = useState<Step>("contact");
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [zone, setZone] = useState<string>(brand.delivery[0].id);
  const [address, setAddress] = useState("");
  const [paying, setPaying] = useState<"idle" | "prompt" | "error">("idle");
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const rows = useMemo(() => items.map((i) => ({ ...i, p: getProduct(i.slug)! })).filter((r) => r.p), [items]);
  const subtotal = rows.reduce((n, r) => n + r.p.price * r.qty, 0);
  const z0 = brand.delivery.find((d) => d.id === zone)!;
  const total = subtotal + z0.fee;
  const afterCutoff = mounted && new Date().getHours() >= 14;

  if (!mounted) return <section className="product wrap checkout" aria-busy="true"><h1 className="t-title m-0">Checkout</h1></section>;
  if (step !== "done" && rows.length === 0) {
    return (
      <section className="product wrap">
        <h1 className="t-title m-0">Checkout</h1>
        <p className="t-soft mt-6">Your bag is empty. <Link href="/#wall" className="link">Go to the Wall</Link>.</p>
      </section>
    );
  }

  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    const r = contactSchema.safeParse(contact);
    if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message]))); return; }
    setErrors({}); setContact((c) => ({ ...c, phone: r.data.phone })); setStep("delivery");
  };
  const submitDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (zone !== "pickup" && address.trim().length < 6) { setErrors({ address: "Add a delivery address or a landmark." }); return; }
    setErrors({}); setStep("payment");
  };
  const pay = async () => {
    const reference = newReference();
    setPaying("prompt");
    setMessage(`Check your phone to approve ${formatMoney(total)}.`);
    try {
      let status: string;
      if (provider === "paystack") {
        const res = await fetch("/api/pay/initiate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ reference, phone: contact.phone, email: contact.email, zone, items: items.map(({ slug, size, qty }) => ({ slug, size, qty })) }) });
        if (!res.ok) throw new Error((await res.json()).error || "Payment could not start.");
        status = "pending";
        for (let k = 0; k < 30 && status === "pending"; k++) {
          await new Promise((r) => setTimeout(r, 4000));
          status = (await (await fetch(`/api/pay/verify?reference=${reference}`)).json()).status;
        }
      } else {
        await mockProvider.initiate({ reference, amount: total, phone: contact.phone, items });
        status = await mockProvider.verify(reference);
      }
      if (status !== "success") throw new Error("The payment was not approved. Try again, or order on WhatsApp.");
      setReceipt({ reference, total, delivery: z0.name, phone: contact.phone, items: rows.map((r) => ({ name: r.p.name, size: r.size, qty: r.qty, price: r.p.price })) });
      clear(); setStep("done"); setPaying("idle");
    } catch (err) {
      setPaying("error"); setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const steps: Step[] = ["contact", "delivery", "payment", "done"];
  const labels = { contact: "Contact", delivery: "Delivery", payment: "Payment", done: "Receipt" };

  return (
    <section className="product wrap checkout" aria-labelledby="co-title">
      <div className="grid12 gap-y-10">
        <div className="col-span-4 md:col-span-6">
          <h1 id="co-title" className="t-title m-0">{step === "done" ? "Thank you" : "Checkout"}</h1>
          <ol className="mt-6 flex list-none gap-5 p-0" aria-label="Steps">
            {steps.map((s) => <li key={s} className="t-label" aria-current={s === step ? "step" : undefined} style={{ color: s === step ? "var(--deep)" : "var(--soft)", borderBottom: s === step ? "1px solid var(--deep)" : "1px solid transparent" }}>{labels[s]}</li>)}
          </ol>

          {step === "contact" && (
            <form onSubmit={submitContact} className="mt-10 grid gap-6" noValidate>
              <Field id="name" label="Name" value={contact.name} onChange={(v) => setContact({ ...contact, name: v })} error={errors.name} autoComplete="name" />
              <Field id="phone" label="M-PESA phone number" value={contact.phone} onChange={(v) => setContact({ ...contact, phone: v })} error={errors.phone} autoComplete="tel" inputMode="tel" hint="07…, 01…, 254… or +254…" />
              <Field id="email" label="Email (optional, for the receipt)" value={contact.email} onChange={(v) => setContact({ ...contact, email: v })} error={errors.email} autoComplete="email" inputMode="email" />
              <button className="btn">Continue to delivery <span aria-hidden>→</span></button>
            </form>
          )}

          {step === "delivery" && (
            <form onSubmit={submitDelivery} className="mt-10 grid gap-6">
              <fieldset className="m-0 grid gap-0 border-0 p-0">
                <legend className="t-label t-deep mb-3">How should it reach you?</legend>
                {brand.delivery.map((d) => (
                  <label key={d.id} className="flex cursor-pointer items-baseline gap-4 py-4" style={{ borderTop: "1px solid var(--hairline)" }}>
                    <input type="radio" name="zone" value={d.id} checked={zone === d.id} onChange={() => setZone(d.id)} />
                    <span className="flex-1"><span className="block">{d.name}</span><span className="t-soft text-[14px]">{d.id === "nairobi" && afterCutoff ? "After 2 pm: arrives tomorrow" : d.note} · {d.days}</span></span>
                    <span className="tnum">{d.fee ? formatMoney(d.fee) : "Free"}</span>
                  </label>
                ))}
              </fieldset>
              {zone !== "pickup" && <Field id="address" label="Delivery address or landmark" value={address} onChange={setAddress} error={errors.address} autoComplete="street-address" multiline />}
              {zone === "pickup" && <p className="t-soft m-0 text-[15px]">{brand.address}</p>}
              <div className="flex gap-3"><button type="button" className="btn btn-ghost" onClick={() => setStep("contact")}>Back</button><button className="btn flex-1">Continue to payment <span aria-hidden>→</span></button></div>
            </form>
          )}

          {step === "payment" && (
            <div className="mt-10">
              <p className="m-0">We will send an M-PESA prompt to <strong className="tnum">{formatKenyanPhone(contact.phone)}</strong>. Approve it with your PIN.</p>
              {provider === "mock" && <p className="t-label mt-4 inline-block px-2 py-1" style={{ border: "1px solid var(--deep)", color: "var(--deep)" }}>Demo payment: no money moves</p>}
              <div className="mt-8 grid gap-3">
                <button type="button" className="btn" onClick={pay} disabled={paying === "prompt"}>{paying === "prompt" ? "Waiting for approval…" : `Pay ${formatMoney(total)} with M-PESA`}</button>
                <button type="button" className="btn btn-ghost" onClick={() => setStep("delivery")} disabled={paying === "prompt"}>Back</button>
              </div>
              <p className="mt-4 min-h-[1.5em]" role="status" aria-live="polite" style={{ color: paying === "error" ? "var(--deep)" : "var(--ink)" }}>{paying !== "idle" ? message : ""}</p>
            </div>
          )}

          {step === "done" && receipt && (
            <div className="checkout-receipt mt-10">
              <p className="t-label t-deep m-0">Receipt · {receipt.reference}</p>
              <ul className="mt-4 list-none p-0">
                {receipt.items.map((i) => <li key={i.name + i.size} className="flex justify-between py-2" style={{ borderTop: "1px solid var(--hairline)" }}><span><span className="t-placard text-[18px]">{i.name}</span> <span className="t-soft text-[14px]">size {i.size} × {i.qty}</span></span><span className="tnum">{formatMoney(i.price * i.qty)}</span></li>)}
              </ul>
              <p className="flex justify-between py-2" style={{ borderTop: "1px solid var(--hairline)" }}><span>{receipt.delivery}</span></p>
              <p className="tnum flex justify-between py-2 text-[20px] font-[560]" style={{ borderTop: "1px solid var(--ink)" }}><span>Paid</span><span>{formatMoney(receipt.total)}</span></p>
              <p className="t-soft text-[14px]">We will message {formatKenyanPhone(receipt.phone)} when it leaves the shop.</p>
              <a className="btn mt-4" target="_blank" rel="noopener" href={shareLink(`I just got my crown from ${brand.name}. Order ${receipt.reference}.`)}>Share on WhatsApp <span aria-hidden>↗</span></a>
            </div>
          )}
        </div>

        {step !== "done" && (
          <aside className="col-span-4 md:col-span-5 md:col-start-8" aria-label="Order summary">
            <div className="p-6" style={{ background: "var(--room-deep-bg)" }}>
              <h2 className="t-label m-0">Your order</h2>
              {rows.map((r) => (
                <div key={r.slug + r.size} className="grid grid-cols-[64px_1fr_auto] items-center gap-4 py-3" style={{ borderBottom: "1px solid var(--hairline)" }}>
                  <Picture entry={r.p.image} alt="" sizes="64px" />
                  <span><span className="t-placard block text-[17px]">{r.p.name}</span><span className="t-soft text-[13px]">Size {r.size} × {r.qty}</span></span>
                  <span className="tnum">{formatMoney(r.p.price * r.qty)}</span>
                </div>
              ))}
              <p className="tnum mt-4 flex justify-between"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></p>
              <p className="tnum flex justify-between"><span>{z0.name}</span><span>{z0.fee ? formatMoney(z0.fee) : "Free"}</span></p>
              <p className="tnum mt-2 flex justify-between pt-3 text-[20px] font-[560]" style={{ borderTop: "1px solid var(--ink)" }}><span>Total</span><span>{formatMoney(total)}</span></p>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

function Field({ id, label, value, onChange, error, hint, multiline, ...rest }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; hint?: string; multiline?: boolean; autoComplete?: string; inputMode?: "tel" | "email" | "text" }) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  const common = { id, value, "aria-invalid": !!error, "aria-describedby": describedBy, className: "field", ...rest };
  return (
    <div>
      <label htmlFor={id} className="t-label t-deep block">{label}</label>
      {multiline ? <textarea {...common} rows={3} onChange={(e) => onChange(e.target.value)} /> : <input {...common} onChange={(e) => onChange(e.target.value)} />}
      {hint && <p id={`${id}-hint`} className="t-soft m-0 mt-1 text-[13px]">{hint}</p>}
      {error && <p id={`${id}-err`} className="m-0 mt-1 text-[14px]" style={{ color: "var(--deep)" }}>{error}</p>}
    </div>
  );
}
