import { NextResponse } from "next/server";

const hits: Record<string, { count: number; reset: number }> = {};
function rateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 5 * 60 * 1000;
  if (!hits[ip] || hits[ip].reset < now) {
    hits[ip] = { count: 1, reset: now + windowMs };
    return true;
  }
  if (hits[ip].count >= 25) return false;
  hits[ip].count++;
  return true;
}

const MODELS = ["gemini-3.8-flash", "gemini-2.5-flash", "gemini-flash-latest"];

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ reply: "बहुत ज़्यादा messages — 5 मिनट बाद try करें।" }, { status: 429 });
  }

  const { message, history } = await req.json();
  if (!message) return NextResponse.json({ reply: "कुछ पूछें 🙂" }, { status: 400 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return NextResponse.json({
      reply: "AI key नहीं है अभी। सामान्य जानकारी: VBUS 5V, VBAT 3.7V, VPH 3.8V और PMIC rails check करें। Live voltage inject कभी न करें।",
    });
  }

  const system =
    "You are ChipLab Pro's mobile repair assistant for Indian technicians. Reply in short Hinglish. " +
    "Focus on safe diagnostics, multimeter/continuity checks, Android/iPhone boards, PMIC/charging/display/UART/boot issues. " +
    "NEVER suggest live voltage injection or shorting. Keep answers under 120 words.";

  const contents = [
    ...(history || []).slice(-6).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.text }],
    })),
    { role: "user", parts: [{ text: system + "\n\nQuestion: " + message }] },
  ];

  for (const model of MODELS) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents, generationConfig: { temperature: 0.5 } }),
        }
      );
      if (r.ok) {
        const data = await r.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return NextResponse.json({ reply: text.trim() });
      }
    } catch {}
  }

  return NextResponse.json({ reply: "AI servers अभी busy हैं — थोड़ी देर बाद try करें।" });
}
