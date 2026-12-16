"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";

function ShopInner() {
  const { user, loading } = useUser();
  const [customers, setCustomers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const [tab, setTab] = useState<"customers" | "jobs" | "parts">("customers");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [device, setDevice] = useState("");
  const [issue, setIssue] = useState("");
  const [partName, setPartName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  async function load() {
    if (!user) return;
    const [c, j, p] = await Promise.all([
      supabase.from("customers").select("*").order("created_at", { ascending: false }),
      supabase.from("job_cards").select("*").order("created_at", { ascending: false }),
      supabase.from("parts_inventory").select("*").order("id", { ascending: false }),
    ]);
    setCustomers(c.data ?? []);
    setJobs(j.data ?? []);
    setParts(p.data ?? []);
  }

  useEffect(() => { load(); }, [user]);

  async function addCustomer() {
    if (!name || !user) return;
    const { error } = await supabase.from("customers").insert({ name, phone });
    if (error) setMsg("Error: " + error.message);
    else { setName(""); setPhone(""); setMsg("Customer added ✅"); load(); }
  }
  async function addJob() {
    if (!device || !issue || !user) return;
    const { error } = await supabase.from("job_cards").insert({ device_model: device, issue_summary: issue });
    if (error) setMsg("Error: " + error.message);
    else { setDevice(""); setIssue(""); setMsg("Job added ✅"); load(); }
  }
  async function addPart() {
    if (!partName || !user) return;
    const { error } = await supabase.from("parts_inventory").insert({ part_name: partName, quantity: Number(qty) || 0, price: Number(price) || 0 });
    if (error) setMsg("Error: " + error.message);
    else { setPartName(""); setQty(""); setPrice(""); setMsg("Part added ✅"); load(); }
  }
  async function del(table: string, id: string) {
    await supabase.from(table).delete().eq("id", id);
    load();
  }

  if (loading) return <p className="muted">Loading...</p>;

  if (!user) {
    return (
      <div>
        <section className="hero">
          <span className="tag">Repair Shop Management</span>
          <h1>Shop</h1>
        </section>
        <div className="card">
          <h3>🔒 Login ज़रूरी है</h3>
          <p className="muted">Shop management (Customer, Job Card, Parts) use करने के लिए Login करें।</p>
          <Link href="/login" className="btn primary">Login करें</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Repair Shop Management</span>
        <h1>Shop</h1>
        <p className="muted">Customer, Job Card aur Parts Inventory manage करें।</p>
      </section>

      {msg && <div className="answer" style={{ marginBottom: 12 }}>{msg}</div>}

      <div className="nav" style={{ marginBottom: 14 }}>
        <button className={tab === "customers" ? "active" : ""} onClick={() => setTab("customers")}>
          Customers ({customers.length})
        </button>
        <button className={tab === "jobs" ? "active" : ""} onClick={() => setTab("jobs")}>
          Jobs ({jobs.length})
        </button>
        <button className={tab === "parts" ? "active" : ""} onClick={() => setTab("parts")}>
          Parts ({parts.length})
        </button>
      </div>

      {tab === "customers" && (
        <>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>नया Customer</h3>
            <div className="row">
              <input className="field" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="field" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <button className="btn primary" onClick={addCustomer}>Add</button>
            </div>
          </div>
          <div className="grid">
            {customers.length === 0 && <p className="muted">अभी कोई customer नहीं है।</p>}
            {customers.map((c) => (
              <div className="card" key={c.id}>
                <span className="tag">Customer</span>
                <h3>{c.name}</h3>
                <p className="muted">{c.phone || "-"}</p>
                <button className="btn" onClick={() => del("customers", c.id)}>Delete</button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "jobs" && (
        <>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>नया Job Card</h3>
            <div className="row">
              <input className="field" placeholder="Device Model" value={device} onChange={(e) => setDevice(e.target.value)} />
              <input className="field" placeholder="Issue" value={issue} onChange={(e) => setIssue(e.target.value)} />
              <button className="btn primary" onClick={addJob}>Add</button>
            </div>
          </div>
          <div className="grid">
            {jobs.length === 0 && <p className="muted">अभी कोई job नहीं है।</p>}
            {jobs.map((j) => (
              <div className="card" key={j.id}>
                <span className="tag">{j.status}</span>
                <h3>{j.device_model}</h3>
                <p className="muted">{j.issue_summary}</p>
                <button className="btn" onClick={() => del("job_cards", j.id)}>Delete</button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "parts" && (
        <>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>नया Part</h3>
            <div className="row">
              <input className="field" placeholder="Part Name" value={partName} onChange={(e) => setPartName(e.target.value)} />
              <input className="field" placeholder="Qty" type="number" value={qty} onChange={(e) => setQty(e.target.value)} />
              <input className="field" placeholder="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
              <button className="btn primary" onClick={addPart}>Add</button>
            </div>
          </div>
          <div className="grid">
            {parts.length === 0 && <p className="muted">अभी कोई part नहीं है।</p>}
            {parts.map((p) => (
              <div className="card" key={p.id}>
                <span className="tag">Part</span>
                <h3>{p.part_name}</h3>
                <p className="muted">Qty: {p.quantity} · ₹{p.price}</p>
                <button className="btn" onClick={() => del("parts_inventory", p.id)}>Delete</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ShopPage() {
  return <AuthGuard><ShopInner /></AuthGuard>;
}
