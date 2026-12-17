"use client";
import { supabase } from "./supabase";

export const DAILY_FREE_LIMIT = 5;

export async function getUserPlan() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("user_plan")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!data) {
    const { data: created } = await supabase
      .from("user_plan")
      .insert({ user_id: user.id, plan: "free" })
      .select()
      .single();
    return created;
  }
  return data;
}

export async function canUseAI() {
  const plan = await getUserPlan();
  if (!plan) return { allowed: true, remaining: DAILY_FREE_LIMIT };

  const today = new Date().toISOString().slice(0, 10);
  if (plan.last_reset !== today) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from("user_plan")
        .update({ daily_ai_count: 0, last_reset: today })
        .eq("user_id", user.id);
    }
    return { allowed: true, remaining: DAILY_FREE_LIMIT };
  }

  if (plan.plan === "pro") return { allowed: true, remaining: 999 };
  return {
    allowed: plan.daily_ai_count < DAILY_FREE_LIMIT,
    remaining: DAILY_FREE_LIMIT - plan.daily_ai_count,
  };
}

export async function incrementAIUsage() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const plan = await getUserPlan();
  if (!plan) return;

  const today = new Date().toISOString().slice(0, 10);
  const newCount = plan.last_reset === today ? plan.daily_ai_count + 1 : 1;

  await supabase
    .from("user_plan")
    .update({ daily_ai_count: newCount, last_reset: today })
    .eq("user_id", user.id);
}
