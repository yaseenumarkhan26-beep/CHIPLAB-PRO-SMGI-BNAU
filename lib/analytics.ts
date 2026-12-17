"use client";
import { supabase } from "./supabase";

export async function track(event: string, data?: any) {
  try {
    await supabase.from("analytics_events").insert({
      event_name: event,
      event_data: data ?? null,
    });
  } catch {}
}
