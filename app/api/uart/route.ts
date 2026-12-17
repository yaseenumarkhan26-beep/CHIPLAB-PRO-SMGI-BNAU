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
      { error: "AI key नहीं है — local analysis देखें।" },
      { status: 500 }
    );
  }

  const prompt =
    `You are an expert mobile hardware repair technician analyzing UART boot logs.\n` +
    `Analyze this Android/iPhone motherboard boot log:\n\n` +
    `"""\n${log.slice(0, 4000)}\n"""\n\n` +
    `Reply ONLY valid JSON with these keys:\n` +
    `{\n` +
    `  "stage": "failure stage जैसे PBL/XBL/DDR/PMIC/UFS/Display",\n` +
    `  "severity": "Critical | High | Medium | Low",\n` +
    `  "ai_summary": "2-3 line Hinglish summary of what went wrong",\n` +
    `  "causes": ["cause 1", "cause 2", ...],\n` +
    `  "test_points": ["TP1", "TP2", ...],\n` +
    `  "checks": ["safe check 1", "safe check 2", ...],\n` +
    `  "fix": ["repair step 1", "repair step 2", ...]\n` +
    `}\n\n` +
    `Rules:\n` +
    `- Language: Hinglish (Hindi + English mix)\n` +
    `- NEVER suggest live voltage injection or shorting\n` +
    `- Only safe multimeter / continuity / visual checks\n` +
    `- Focus on Qualcomm/MTK/Apple boards\n` +
    `- Keep each array to 3-6 items`;

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.3,
          },
        }),
      }
    );

    if (!r.ok) {
      console.error("Gemini UART error", await r.text());
      return NextResponse.json(
        { error: "AI service temporarily unavailable" },
        { status: 500 }
      );
    }

    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return NextResponse.json(
        { error: "AI response खाली आया" },
        { status: 500 }
      );
    }

    const cleaned = text.replace(/```json|```/g, "").trim();
    return NextResponse.json(JSON.parse(cleaned));
  } catch (e: any) {
    console.error("Gemini UART exception", e);
    return NextResponse.json(
      { error: "AI call failed" },
      { status: 500 }
    );
  }
}
