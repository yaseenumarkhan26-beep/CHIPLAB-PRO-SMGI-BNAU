import { NextResponse } from "next/server";

function smartFallback(symptom: string) {
  const s = symptom.toLowerCase();
  if (s.includes("charge") || s.includes("charging")) {
    return {
      likely_causes: ["Charging port faulty", "Charging IC fault", "VBUS line open/short", "Battery faulty"],
      safe_checks: ["VBUS पर 5V measure करें", "Charging port pins inspect करें", "Charging IC temperature check करें"],
      warning: "Live voltage inject न करें। Power off में continuity check करें।",
    };
  }
  if (s.includes("display") || s.includes("screen")) {
    return {
      likely_causes: ["Display connector loose", "Backlight IC fault", "Display flex damaged", "Display IC fault"],
      safe_checks: ["Display connector reseat करें", "Backlight voltage measure करें", "Flex cable continuity check करें"],
      warning: "Display panel को बिना ESD protection handle न करें।",
    };
  }
  if (s.includes("network") || s.includes("sim") || s.includes("signal")) {
    return {
      likely_causes: ["SIM connector fault", "Antenna continuity issue", "RF IC fault", "Baseband firmware issue"],
      safe_checks: ["SIM pins inspect करें", "Antenna path continuity check करें", "RF section voltage measure करें"],
      warning: "RF section में live signal probing से बचें।",
    };
  }
  if (s.includes("heat") || s.includes("hot")) {
    return {
      likely_causes: ["Short circuit", "PMIC/Charging IC fault", "Battery faulty", "Software drain"],
      safe_checks: ["Power off में short-to-ground check करें", "Current consumption measure करें", "Hot component identify करें"],
      warning: "Shorted board को लंबे समय तक power पर न रखें।",
    };
  }
  return {
    likely_causes: ["Battery / VBUS issue", "PMIC rail missing", "Charging IC fault", "Fuse blown"],
    safe_checks: ["VBUS 5V check करें", "Battery voltage measure करें", "Fuse continuity check करें", "PMIC rails short check करें"],
    warning: "कभी live voltage inject न करें। केवल multimeter/continuity checks करें।",
  };
}

export async function POST(req: Request) {
  const { symptom } = await req.json();
  if (!symptom) return NextResponse.json({ error: "Symptom required" }, { status: 400 });

  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json(smartFallback(symptom));

  try {
    const prompt = `You are a mobile repair diagnostic assistant. Symptom: "${symptom}".
Reply ONLY valid JSON: {"likely_causes":[],"safe_checks":[],"warning":""} in Hinglish.
Rules: NEVER suggest live voltage injection or shorting. Only multimeter/continuity/visual checks.`;

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      }),
    });
    if (!r.ok) return NextResponse.json(smartFallback(symptom));
    const data = await r.json();
    return NextResponse.json(JSON.parse(data.choices[0].message.content));
  } catch {
    return NextResponse.json(smartFallback(symptom));
  }
}
