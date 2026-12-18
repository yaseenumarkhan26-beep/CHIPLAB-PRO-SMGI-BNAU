"use client";
import { useEffect, useState } from "react";
import { isSoundMuted, setSoundMuted, playSound } from "@/lib/sound";

export default function SoundToggle() {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(isSoundMuted());

    // Global click sound for buttons and nav links
    const handler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("button, a.btn, .nav a, .nav button");
      if (target) playSound("click");
    };
    document.addEventListener("click", handler, true);

    // Unlock AudioContext on first touch/click
    const unlock = () => {
      playSound("tick");
      document.removeEventListener("pointerdown", unlock);
    };
    document.addEventListener("pointerdown", unlock, { once: true });

    const onChange = () => setMuted(isSoundMuted());
    window.addEventListener("chiplab-sound-change", onChange);

    return () => {
      document.removeEventListener("click", handler, true);
      window.removeEventListener("chiplab-sound-change", onChange);
    };
  }, []);

  function toggle() {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playSound("success");
  }

  return (
    <button
      onClick={toggle}
      className="btn"
      title={muted ? "Sound ON करें" : "Sound OFF करें"}
      style={{ padding: "6px 10px", fontSize: 14 }}
      aria-label="Sound toggle"
    >
      {muted ? "🔇" : "🔊"}
    </button>
  );
}
