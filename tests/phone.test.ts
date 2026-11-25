import { describe, expect, it } from "vitest";
import { normalizeKenyanPhone, kenyanPhone } from "../src/commerce/phone";

describe("normalizeKenyanPhone", () => {
  it.each([
    ["0712345678", "254712345678"],
    ["0712 345 678", "254712345678"],
    ["0112345678", "254112345678"],
    ["254712345678", "254712345678"],
    ["254112345678", "254112345678"],
    ["+254712345678", "254712345678"],
    ["+254 712-345-678", "254712345678"],
    ["+254112345678", "254112345678"],
  ])("normalises %s", (input, out) => expect(normalizeKenyanPhone(input)).toBe(out));

  it.each(["0812345678", "071234567", "07123456789", "+255712345678", "712345678", "abc", ""])("rejects %s", (input) =>
    expect(normalizeKenyanPhone(input)).toBeNull());

  it("validates with zod and returns the normalised number", () => {
    expect(kenyanPhone.parse(" 0722 000 111 ")).toBe("254722000111");
    expect(kenyanPhone.safeParse("12345").success).toBe(false);
  });
});
