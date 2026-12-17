"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";

const STATUSES = ["Received", "Diagnosing", "Repairing", "Waiting Parts", "Ready", "Delivered"];

function ShopInner() {
  const { user, loading } = useUser();
  const [tab, setTab] = useState<"customers" | "jobs" | "parts">("customers");
  const [customers, setCustomers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [device, setDevice] = useState("");
  const [issue, setIssue] = useState("");
  const [amount, setAmount] = useState("");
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
    const { error } = await supabase.from("job_cards").insert({
      device_model: device, issue_summary: issue, status: "Received",
    });
    if (error) setMsg("Error: " + error.message);
    else { setDevice(""); setIssue(""); setAmount(""); setMsg("Job added ✅"); load(); }
  }
  async function addPart() {
    if (!partName || !user) return;
    const { error } = await supabase.from("parts_inventory").insert({
      part_name: partName, quantity: Number(qty) || 0, price: Number(price) || 0,
    });
    if (error) setMsg("Error: " + error.message);
    else { setPartName(""); setQty(""); setPrice(""); setMsg("Part added ✅"); load(); }
  }
  async function updateStatus(id: string, status: string) {
    await supabase.from("job_cards").update({ status }).eq("id", id);
    load();
  }
  async function del(table: string, id: string) {
    await supabase.from(table).delete().eq("id", id);
    load();
  }

  const q = search.toLowerCase();
  const fCustomers = customers.filter((c) => c.name?.toLowerCase().includes(q) || c.phone?.includes(q));
  const fJobs = jobs.filter((j) => j.device_model?.toLowerCase().includes(q) || j.issue_summary?.toLowerCase().includes(q));
  const fParts = parts.filter((p) => p.part_name?.toLowerCase().includes(q));

  const pendingJobs = jobs.filter((j) => j.status !== "Delivered").length;
  const deliveredJobs = jobs.filter((j) => j.status === "Delivered").length;

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) {
    return (
      <div>
        <section className="hero"><span className="tag">Repair Shop Management</span><h1>Shop</h1></section>
        <div className="card">
          <h3>🔒 Login ज़रूरी है</h3>
          <p className="muted">Shop management use करने के लिए Login करें।</p>
          <Link href="/login" className="btn primary">Login करें</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Repair Shop Management</span>
        <h1>Shop Dashboard</h1>
      </section>

      <div className="grid" style={{ marginBottom: 14 }}>
        <div className="card"><span className="tag">Customers</span><p className="stat">{customers.length}</p></div>
        <div className="card"><span className="tag">Pending Jobs</span><p className="stat">{pendingJobs}</p></div>
        <div className="card"><span className="tag">Delivered</span><p className="stat">{deliveredJobs}</p></div>
        <div className="card"><span className="tag">Parts</span><p className="stat">{parts.length}</p></div>
      </div>

      {msg && <div className="answer" style={{ marginBottom: 12 }}>{msg}</div>}

      <div className="card" style={{ marginBottom: 14 }}>
        <input
          className="field"
          placeholder="🔍 Search customer / job / part..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="nav" style={{ marginBottom: 14 }}>
        <button className={tab === "customers" ? "active" : ""} onClick={() => setTab("customers")}>Customers ({fCustomers.length})</button>
        <button className={tab === "jobs" ? "active" : ""} onClick={() => setTab("jobs")}>Jobs ({fJobs.length})</button>
        <button className={tab === "parts" ? "active" : ""} onClick={() => setTab("parts")}>Parts ({fParts.length})</button>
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
            {fCustomers.length === 0 && <p className="muted">कोई customer नहीं मिला।</p>}
            {fCustomers.map((c) => (
              <div className="card" key={c.id}>
                <span className="tag">Customer</span>
                <h3>{c.name}</h3>
                <p className="muted">📞 {c.phone || "-"}</p>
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
            {fJobs.length === 0 && <p className="muted">कोई job नहीं मिला।</p>}
            {fJobs.map((j) => (
              <div className="card" key={j.id}>
                <span className="tag" style={{ color: j.status === "Delivered" ? "var(--green)" : "var(--cyan)" }}>
                  {j.status}
                </span>
                <h3>{j.device_model}</h3>
                <p className="muted">{j.issue_summary}</p>

                <select
                  className="field"
                  value={j.status}
                  onChange={(e) => updateStatus(j.id, e.target.value)}
                >
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>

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
            {fParts.length === 0 && <p className="muted">कोई part नहीं मिला।</p>}
            {fParts.map((p) => (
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
