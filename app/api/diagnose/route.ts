import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { symptom } = await req.json();
  return NextResponse.json({
    likely_causes: ["Charging IC", "VBUS line"],
    safe_checks: ["VBUS 5V measure करें", "Fuse check करें"],
    warning: "Live voltage inject न करें। " + symptom,
  });
}

