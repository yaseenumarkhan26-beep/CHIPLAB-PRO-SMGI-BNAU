"use client";

const KEY = "chiplab_shop_offline_v1";
const MAX_ITEMS = 100;

export type OfflineItem = {
  id: string;
  type: "customer" | "job" | "part";
  data: any;
  synced: boolean;
  created_at: string;
};

function readStore(): OfflineItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function writeStore(items: OfflineItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(items.slice(-MAX_ITEMS)));
}

export function queueOffline(type: "customer" | "job" | "part", data: any) {
  const items = readStore();
  items.push({
    id: "off-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
    type, data, synced: false, created_at: new Date().toISOString(),
  });
  writeStore(items);
}

export function getPendingCount(): number {
  return readStore().filter((i) => !i.synced).length;
}

export async function syncOffline(supabase: any): Promise<number> {
  const items = readStore();
  let synced = 0;
  for (const it of items) {
    if (it.synced) continue;
    try {
      let table = "";
      if (it.type === "customer") table = "customers";
      else if (it.type === "job") table = "job_cards";
      else if (it.type === "part") table = "parts_inventory";
      const { error } = await supabase.from(table).insert(it.data);
      if (!error) { it.synced = true; synced++; }
    } catch {}
  }
  writeStore(items);
  return synced;
}

export function clearSynced() {
  const items = readStore().filter((i) => !i.synced);
  writeStore(items);
}
