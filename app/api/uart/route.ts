import { NextResponse } from "next/server";

const hits: Record<string, { count: number; reset: number }> = {};
function rateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 5 * 60 * 1000;
  if (!hits[ip] || hits[ip].reset < now) {
    hits[ip] = { count: 1, reset: now + windowMs };
    return true;
  }
  if (hits[ip].count >= 15) return false;
  hits[ip].count++;
  return true;
}

// Fallback models — 503 आने पर अगला try होगा
const MODELS = [
  "gemini-3.8-flash",
  "gemini-2.5-flash",
  "gemini-flash-latest",
  "gemini-2.0-flash-lite",
];

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. 5 मिनट बाद try करें।" },
      { status: 429 }
    );
  }

  const { log } = await req.json();
  if (!log || typeof log !== "string") {
    return NextResponse.json({ error: "Boot log required" }, { status: 400 });
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "AI key नहीं है — Vercel में GEMINI_API_KEY set करें।" },
      { status: 500 }
    );
  }

  const prompt =
    `You are an expert mobile hardware repair technician analyzing UART boot logs.\n` +
    `Analyze this Android/iPhone motherboard boot log:\n\n` +
    `"""\n${log.slice(0, 4000)}\n"""\n\n` +
    `Reply ONLY valid JSON with keys: stage, severity, ai_summary, causes, test_points, checks, fix.\n` +
    `Language: Hinglish. NEVER suggest live voltage injection. Only safe multimeter/continuity/visual checks.`;

  let lastError = "";

  for (const model of MODELS) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const controller = new AbortController();
        const t = setTimeout(() => controller.abort(), 45000);

        const r = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.3,
              },
            }),
          }
        );
        clearTimeout(t);

        if (r.ok) {
          const data = await r.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            const cleaned = text.replace(/```json|```/g, "").trim();
            return NextResponse.json(JSON.parse(cleaned));
          }
        } else {
          lastError = `${model} → HTTP ${r.status}`;
          if (r.status === 503 || r.status === 429) break;
        }
      } catch (e: any) {
        lastError = `${model} → ${e.message}`;
      }
      await new Promise((res) => setTimeout(res, 1200));
    }
  }

  return NextResponse.json(
    {
      error:
        "AI servers अभी busy हैं (503)। थोड़ी देर बाद try करें, या नीचे Local Diagnosis देखें। " +
        `[${lastError}]`,
    },
    { status: 503 }
  );
}
