"use client";

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isSoundMuted(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("chiplab_sound_muted") === "1";
}

export function setSoundMuted(muted: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem("chiplab_sound_muted", muted ? "1" : "0");
  window.dispatchEvent(new CustomEvent("chiplab-sound-change"));
}

export type SoundType =
  | "click"
  | "beep"
  | "success"
  | "error"
  | "complete"
  | "warn"
  | "tick";

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  gainVal = 0.08,
  startOffset = 0
) {
  const c = getCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;

  const now = c.currentTime + startOffset;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(type: SoundType = "click") {
  if (isSoundMuted()) return;
  try {
    switch (type) {
      case "click":
        tone(800, 0.05, "sine", 0.05);
        break;
      case "beep":
        tone(2400, 0.12, "square", 0.09);
        break;
      case "success":
        tone(880, 0.1, "sine", 0.08, 0);
        tone(1174, 0.12, "sine", 0.08, 0.1);
        break;
      case "error":
        tone(220, 0.18, "sawtooth", 0.08, 0);
        tone(180, 0.22, "sawtooth", 0.08, 0.16);
        break;
      case "complete":
        tone(523, 0.12, "sine", 0.08, 0);
        tone(659, 0.12, "sine", 0.08, 0.12);
        tone(784, 0.16, "sine", 0.08, 0.24);
        tone(1046, 0.25, "sine", 0.08, 0.4);
        break;
      case "warn":
        tone(660, 0.1, "triangle", 0.08, 0);
        tone(660, 0.1, "triangle", 0.08, 0.16);
        break;
      case "tick":
        tone(1200, 0.03, "sine", 0.04);
        break;
    }
  } catch {}
}
