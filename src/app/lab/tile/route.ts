import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Dev-only: the Phase 0 style tile. 404 in production builds. */
export async function GET() {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const html = await readFile(join(process.cwd(), "lab", "tile", "index.html"), "utf8");
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
