import { NextResponse } from "next/server";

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
  const { symptom, image } = await req.json();
  if (!symptom && !image) return NextResponse.json({ error: "Symptom or image required" }, { status: 400 });

  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json(fallback(symptom));

  const content: any[] = [
    {
      type: "text",
      text:
        `You are a mobile repair diagnostic assistant.\n` +
        `Symptom: "${symptom || "(no text)"}".\n` +
        `If image is provided, analyze the board components/shorts visually (shorted caps, burnt IC, liquid damage, cold solder).\n` +
        `Reply ONLY valid JSON: {"likely_causes":[],"safe_checks":[],"warning":""} in Hinglish.\n` +
        `Rules: NEVER suggest live voltage injection or shorting. Only multimeter/continuity/visual checks.`,
    },
  ];
  if (image) content.push({ type: "image_url", image_url: { url: image } });

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      }),
    });
    if (!r.ok) return NextResponse.json(fallback(symptom));
    const data = await r.json();
    return NextResponse.json(JSON.parse(data.choices[0].message.content));
  } catch {
    return NextResponse.json(fallback(symptom));
  }
}
