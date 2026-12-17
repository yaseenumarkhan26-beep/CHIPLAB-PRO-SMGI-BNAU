"use client";

export default function ShareApp() {
  function share() {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    const text =
      `📱 ChipLab Pro by AI Busketweelz — मोबाइल रिपेयर सीखो!\n\n` +
      `🤖 AI Fault Detective (Photo + Gemini)\n` +
      `🎮 Practice Lab + Multimeter 2.0\n` +
      `📚 20 Chapters + 📊 50 Q IQ Check\n` +
      `🏪 Shop Management + PDF Job Card\n\n` +
      `🔗 ${url}\n\n` +
      `🎥 YouTube: https://youtube.com/@al-busketweelz`;
    if (typeof navigator !== "undefined" && (navigator as any).share) {
      (navigator as any).share({ title: "ChipLab Pro", text, url }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
  }

  return (
    <button className="btn primary" onClick={share}>📤 Share App</button>
  );
}
