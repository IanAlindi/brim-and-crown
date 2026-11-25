import sharp from "sharp";
import type { ImageResponse } from "next/og";

/**
 * Link-preview cards as JPEG. next/og renders PNG, which for a photo card comes out around 350 KB; WhatsApp is known
 * to drop preview images over roughly 300 KB, so the card is re-encoded (about a quarter of the size).
 */
export async function asJpeg(card: ImageResponse) {
  const png = Buffer.from(await card.arrayBuffer());
  const jpg = await sharp(png).flatten({ background: "#ffffff" }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg" } });
}
