"use client";
import { supabase } from "./supabase";

export async function track(event: string, data?: any) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("analytics_events").insert({
      user_id: user?.id ?? null,
      event_name: event,
      event_data: data ?? null,
    });
  } catch {}
}
