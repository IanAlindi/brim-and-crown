/**
 * Records the site's recording mode for Instagram as a frame sequence.
 *
 *   npm run start                       # in another terminal (or point --url at a deployment)
 *   npm run record -- --format=reel     # 1080x1920, or --format=feed for 1080x1350
 *
 * Drives the installed Google Chrome over the DevTools protocol (no extra packages), saves JPEG frames to
 * /recordings/<format>-<time>/ and prints the ffmpeg command that turns them into an .mp4.
 */
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const format = arg("format", "reel") === "feed" ? "feed" : "reel";
const base = arg("url", "http://localhost:3000");
const size = format === "reel" ? { w: 1080, h: 1920 } : { w: 1080, h: 1350 };
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error("Set CHROME_PATH to a Chrome or Chromium executable.");

const port = 9520;
const out = join(process.cwd(), "recordings", `${format}-${new Date().toISOString().replace(/[:.]/g, "-")}`);
await mkdir(out, { recursive: true });
const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), "bc-record")}`, "--hide-scrollbars", "--mute-audio", `--window-size=${size.w},${size.h}`, "about:blank"], { stdio: "ignore" });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
let targets: { type: string; webSocketDebuggerUrl: string }[] = [];
for (let i = 0; i < 60 && !targets.length; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(250); } }
const ws = new WebSocket(targets.find((t) => t.type === "page")!.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map<number, (v: any) => void>(); const handlers: ((m: any) => void)[] = [];
ws.onmessage = (e) => { const m = JSON.parse(String(e.data)); if (m.id && pending.has(m.id)) { pending.get(m.id)!(m.result); pending.delete(m.id); } else handlers.forEach((h) => h(m)); };
const send = (method: string, params: object = {}) => new Promise<any>((res) => { const k = ++id; pending.set(k, res); ws.send(JSON.stringify({ id: k, method, params })); });

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: size.w, height: size.h, deviceScaleFactor: 1, mobile: false });
let n = 0;
handlers.push(async (m) => {
  if (m.method !== "Page.screencastFrame") return;
  const { data, sessionId } = m.params;
  send("Page.screencastFrameAck", { sessionId });
  await writeFile(join(out, `f${String(n++).padStart(5, "0")}.jpg`), Buffer.from(data, "base64"));
});
await send("Page.navigate", { url: `${base}/?record=1&format=${format}` });
await sleep(2500);
await send("Page.startScreencast", { format: "jpeg", quality: 88, everyNthFrame: 1 });
const started = Date.now();
for (;;) {
  await sleep(500);
  const r = await send("Runtime.evaluate", { expression: "document.documentElement.dataset.record", returnByValue: true });
  if (r?.result?.value === "done" || Date.now() - started > 60_000) break;
}
await send("Page.stopScreencast");
const secs = (Date.now() - started) / 1000;
ws.close(); proc.kill();
const fps = Math.max(1, Math.round(n / secs));
console.log(`saved ${n} frames (${secs.toFixed(1)} s, ~${fps} fps) to ${out}`);
console.log(`make the video: ffmpeg -framerate ${fps} -i "${join(out, "f%05d.jpg")}" -c:v libx264 -pix_fmt yuv420p -vf "scale=${size.w}:${size.h}" "${out}.mp4"`);
