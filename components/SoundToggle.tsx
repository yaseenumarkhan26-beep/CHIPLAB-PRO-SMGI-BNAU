"use client";

import { useEffect, useState } from "react";
import { isSoundMuted, setSoundMuted, playSound } from "@/lib/sound";

export default function SoundToggle() {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(isSoundMuted());

    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'button, a, [role="button"], [role="link"], summary, input[type="checkbox"], input[type="radio"], select, [data-sound-click]'
      );

      if (!interactive) return;

      // Sound toggle apna sound khud manage karta hai.
      if (interactive.closest('[aria-label="Sound toggle"]')) return;

      playSound("click");
    };

    const onChange = () => setMuted(isSoundMuted());

    const unlock = () => {
      if (!isSoundMuted()) playSound("tick");
    };

    document.addEventListener("click", handler, true);
    document.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("chiplab-sound-change", onChange);

    return () => {
      document.removeEventListener("click", handler, true);
      window.removeEventListener("chiplab-sound-change", onChange);
      document.removeEventListener("pointerdown", unlock);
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
