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

function fallback(symptom: string) {
  const s = (symptom || "").toLowerCase();
  if (s.includes("charg"))
    return {
      likely_causes: ["Charging port faulty", "Charging IC fault", "VBUS line open", "Battery faulty"],
      safe_checks: ["VBUS 5V measure करें", "Charging port inspect करें", "Charging IC temp check करें"],
      warning: "Live voltage inject न करें — Multimeter से check करें।",
    };
  if (s.includes("display") || s.includes("screen"))
    return {
      likely_causes: ["Display connector loose", "Backlight IC fault", "Flex damaged"],
      safe_checks: ["Connector reseat करें", "Backlight voltage measure करें"],
      warning: "ESD protection के साथ handle करें।",
    };
  return {
    likely_causes: ["Battery / VBUS issue", "PMIC rail missing", "Charging IC fault"],
    safe_checks: ["VBUS 5V check करें", "Battery voltage measure करें", "PMIC short check करें"],
    warning: "कभी live voltage inject न करें।",
  };
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. 5 मिनट बाद try करें।" }, { status: 429 });
  }

  const { symptom, image, images } = await req.json();
  const allImages: string[] = images ? images : image ? [image] : [];

  if (!symptom && allImages.length === 0)
    return NextResponse.json({ error: "Symptom or image required" }, { status: 400 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json(fallback(symptom));

  const parts: any[] = [
    {
      text:
        `You are a mobile repair diagnostic assistant.\n` +
        `Symptom: "${symptom || "(no text)"}".\n` +
        `Total photos: ${allImages.length}. ` +
        `Analyze board images visually: shorted caps, burnt IC, liquid damage, cold solder, blown fuse, missing parts, corrosion.\n` +
        `Cross-check all photos if multiple provided.\n` +
        `Reply ONLY valid JSON with keys: likely_causes (array), safe_checks (array), warning (string).\n` +
        `Language: Hinglish. Rules: NEVER suggest live voltage injection or shorting. Only multimeter/continuity/visual checks.`,
    },
  ];

  allImages.forEach((img) => {
    const m = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(img);
    if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
  });

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
        }),
      }
    );
    if (!r.ok) return NextResponse.json(fallback(symptom));
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return NextResponse.json(fallback(symptom));
    const cleaned = text.replace(/```json|```/g, "").trim();
    return NextResponse.json(JSON.parse(cleaned));
  } catch {
    return NextResponse.json(fallback(symptom));
  }
}
