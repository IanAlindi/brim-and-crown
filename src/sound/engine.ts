"use client";
/**
 * Every sound is synthesised with Web Audio (no files, no licences). Off by default; one AudioContext,
 * created on the first sound after the visitor turns sound on, suspended when the tab is hidden.
 * Levels stay well below a notification ping.
 */
import { usePrefs } from "@/motion/prefs";

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let lastTick = 0;

function audio() {
  if (!usePrefs.getState().sound) return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    noise = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
    const d = noise.getChannelData(0);
    // pink-ish noise
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11;
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) ctx?.suspend(); else ctx?.resume(); });
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function noiseBurst(c: AudioContext, freq: number, q: number, gain: number, dur: number) {
  const src = c.createBufferSource(); src.buffer = noise;
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain(); const t = c.currentTime;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination); src.start(t); src.stop(t + dur + 0.05);
}

export const sound = {
  /** hover on a hat: band-passed noise, 120 ms, very quiet */
  brush() { const c = audio(); if (c) noiseBurst(c, 1800, 0.8, 0.035, 0.12); },
  /** the hat lands: 90 Hz thump with a soft noise tail */
  thup() {
    const c = audio(); if (!c) return;
    const o = c.createOscillator(); const g = c.createGain(); const t = c.currentTime;
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.16);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.2);
    noiseBurst(c, 600, 0.7, 0.03, 0.18);
  },
  /** stitch ticks while the thread draws, at most 6 a second */
  tick() {
    const now = performance.now(); if (now - lastTick < 166) return; lastTick = now;
    const c = audio(); if (c) noiseBurst(c, 4200, 6, 0.012, 0.03);
  },
};
