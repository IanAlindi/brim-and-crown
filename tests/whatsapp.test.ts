import { describe, expect, it } from "vitest";
import { whatsappLink, whatsappMessage } from "../src/commerce/whatsapp";
import { brand } from "../src/brand/brand.config";

describe("whatsapp", () => {
  it("builds the brief's message", () => {
    expect(whatsappMessage([{ name: "Flame Fitted", type: "Fitted cap", colour: "Sky blue", size: "M" }]))
      .toBe(`Hi ${brand.name}, I'd like the Flame Fitted fitted cap in sky blue, size M. Delivery to: `);
  });
  it("encodes the message into a wa.me link", () => {
    const link = whatsappLink([{ name: "Faded Dad Cap", type: "Six-panel dad cap", colour: "Washed olive", size: "One size" }]);
    expect(link.startsWith(`https://wa.me/${brand.whatsapp}?text=`)).toBe(true);
    expect(decodeURIComponent(link.split("text=")[1])).toContain("Faded Dad Cap six-panel dad cap in washed olive, size One size");
  });
});
