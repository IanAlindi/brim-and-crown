import { z } from "zod";

/**
 * Kenyan mobile numbers: accepts 07XXXXXXXX, 01XXXXXXXX, 2547…, 2541…, +2547…, +2541… (spaces and dashes allowed)
 * and normalises to 2547XXXXXXXX / 2541XXXXXXXX, the format M-PESA STK push expects.
 */
export function normalizeKenyanPhone(input: string): string | null {
  const digits = input.replace(/[\s\-().]/g, "");
  const m = digits.match(/^(?:\+?254|0)([17]\d{8})$/);
  return m ? `254${m[1]}` : null;
}

export const kenyanPhone = z
  .string()
  .trim()
  .min(1, "Enter your phone number.")
  .transform((v, ctx) => {
    const n = normalizeKenyanPhone(v);
    if (!n) {
      ctx.addIssue({ code: "custom", message: "Use a Kenyan mobile number, like 0712 345 678." });
      return z.NEVER;
    }
    return n;
  });

export const formatKenyanPhone = (n: string) => `+${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6, 9)} ${n.slice(9)}`;
