import { brand } from "@/brand/brand.config";
import { formatMoney } from "@/commerce/money";
import { Stitch } from "../Stitch";

export function HowToOrder() {
  const [nbo, ke] = brand.delivery;
  const lanes = [
    { name: "Pay with M-PESA", text: "Add to bag, enter your number, approve the prompt on your phone." },
    { name: "Order on WhatsApp", text: "Send us the hat and size; we confirm in minutes." },
    { name: "Delivery", text: `Nairobi same day if you order by 2 pm (${formatMoney(nbo.fee)}). Rest of Kenya in 1–3 days (${formatMoney(ke.fee)}). Free pickup at the shop.` },
  ];
  return (
    <section className="section order" aria-labelledby="order-title">
      <Stitch />
      <div className="wrap">
        <h2 id="order-title" className="t-title m-0 max-w-[14ch]">Three ways to get your crown</h2>
        <div className="order-lanes mt-14">
          {lanes.map((l) => (
            <div key={l.name} className="order-lane">
              <h3 className="t-placard m-0">{l.name}</h3>
              <p className="t-soft mt-3 mb-0 measure">{l.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
