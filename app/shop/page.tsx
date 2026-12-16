"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";

export default function ShopPage() {
  const [c, setC] = useState<any[]>([]);
  const [j, setJ] = useState<any[]>([]);
  const [p, setP] = useState<any[]>([]);

  useEffect(() => {
    supabase.from("customers").select("*").then(({ data }) => setC(data ?? []));
    supabase.from("job_cards").select("*").then(({ data }) => setJ(data ?? []));
    supabase.from("parts_inventory").select("*").then(({ data }) => setP(data ?? []));
  }, []);

  return (
    <AuthGuard>
      <div>
        <section className="hero">
          <span className="tag">Repair Shop</span>
          <h1>Shop Management</h1>
        </section>
        <div className="grid">
          <div className="card"><h3>Customers</h3><p className="stat">{c.length}</p></div>
          <div className="card"><h3>Jobs</h3><p className="stat">{j.length}</p></div>
          <div className="card"><h3>Parts</h3><p className="stat">{p.length}</p></div>
        </div>
      </div>
    </AuthGuard>
  );
}
