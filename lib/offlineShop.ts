"use client";

const KEY = "chiplab_shop_offline_v1";

export type OfflineCustomer = { name: string; phone: string; created_at: string };
export type OfflineJob = { device_model: string; issue_summary: string; status: string; created_at: string };

export function saveOffline(type: "customer" | "job", data: any) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(KEY);
    const store = raw ? JSON.parse(raw) : { customers: [], jobs: [] };
    store[type === "customer" ? "customers" : "jobs"].push({ ...data, created_at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {}
}

export function getOffline() {
  if (typeof window === "undefined") return { customers: [], jobs: [] };
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { customers: [], jobs: [] };
  } catch {
    return { customers: [], jobs: [] };
  }
}

export function clearOffline() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}
