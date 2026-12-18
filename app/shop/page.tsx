"use client";
import { playSound } from "@/lib/sound";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";
import { queueOffline, syncOffline, getPendingCount } from "@/lib/offlineShop";

const STATUSES = ["Received", "Diagnosing", "Repairing", "Waiting Parts", "Ready", "Delivered"];
const PAGE_SIZE = 50;

function ShopInner() {
  const { user, loading } = useUser();
  const [tab, setTab] = useState<"customers" | "jobs" | "parts">("customers");
  const [customers, setCustomers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [counts, setCounts] = useState({ customers: 0, jobs: 0, parts: 0 });
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [msg, setMsg] = useState("");
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [device, setDevice] = useState("");
  const [issue, setIssue] = useState("");
  const [imei, setImei] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [jobCustomer, setJobCustomer] = useState("");
  const [partName, setPartName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [printJob, setPrintJob] = useState<any>(null);

  async function load() {
    if (!user) return;
    const [c, j, p] = await Promise.all([
      supabase.from("customers").select("*").order("created_at", { ascending: false }).limit(limit),
      supabase.from("job_cards").select("*").order("created_at", { ascending: false }).limit(limit),
      supabase.from("parts_inventory").select("*").order("id", { ascending: false }).limit(limit),
    ]);
    setCustomers(c.data ?? []);
    setJobs(j.data ?? []);
    setParts(p.data ?? []);

    const [cc, jc, pc] = await Promise.all([
      supabase.from("customers").select("*", { count: "exact", head: true }),
      supabase.from("job_cards").select("*", { count: "exact", head: true }),
      supabase.from("parts_inventory").select("*", { count: "exact", head: true }),
    ]);
    setCounts({ customers: cc.count ?? 0, jobs: jc.count ?? 0, parts: pc.count ?? 0 });
  }

  useEffect(() => {
    (async () => {
      if (typeof navigator !== "undefined" && navigator.onLine) {
        const count = getPendingCount();
        if (count > 0) {
          const synced = await syncOffline(supabase);
          if (synced > 0) setMsg(`${synced} offline entries sync हो गए ✅`);
        }
      }
      load();
    })();

    const onOnline = async () => {
      const synced = await syncOffline(supabase);
      if (synced > 0) { setMsg(`${synced} sync ✅`); playSound("complete"); load(); }
    };
    if (typeof window !== "undefined") window.addEventListener("online", onOnline);
    return () => {
      if (typeof window !== "undefined") window.removeEventListener("online", onOnline);
    };
  }, [user, limit]);

  async function addCustomer() {
    if (!name || !user) return;
    const payload = { name, phone, user_id: user.id };
    try {
      const { error } = await supabase.from("customers").insert(payload);
      if (error) throw error;
      setName(""); setPhone(""); setMsg("Customer added ✅"); playSound("success"); load();
    } catch {
      queueOffline("customer", payload);
      setName(""); setPhone("");
      setMsg("Offline में save 📴"); playSound("warn");
    }
  }

  async function addJob() {
    if (!device || !issue || !user) return;
    const payload = {
      device_model: device,
      issue_summary: issue,
      status: "Received",
      customer_id: jobCustomer || null,
      imei: imei || null,
      amount: Number(amount) || 0,
      notes: notes || null,
      user_id: user.id,
    };
    try {
      const { error } = await supabase.from("job_cards").insert(payload);
      if (error) throw error;
      setDevice(""); setIssue(""); setImei(""); setAmount(""); setNotes(""); setJobCustomer("");
      setMsg("Job added ✅"); playSound("success"); load();
    } catch {
      queueOffline("job", payload);
      setDevice(""); setIssue(""); setImei(""); setAmount(""); setNotes(""); setJobCustomer("");
      setMsg("Offline में save 📴"); playSound("warn");
    }
  }

  async function addPart() {
    if (!partName || !user) return;
    const payload = {
      part_name: partName,
      quantity: Number(qty) || 0,
      price: Number(price) || 0,
      user_id: user.id,
    };
    try {
      const { error } = await supabase.from("parts_inventory").insert(payload);
      if (error) throw error;
      setPartName(""); setQty(""); setPrice(""); setMsg("Part added ✅"); playSound("success"); load();
    } catch {
      queueOffline("part", payload);
      setPartName(""); setQty(""); setPrice("");
      setMsg("Offline में save 📴"); playSound("warn");
    }
  }

  async function updateStatus(id: string, status: string) {
    await supabase.from("job_cards").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
    load();
  }

  async function del(table: string, id: string) {
    await supabase.from(table).delete().eq("id", id);
    load();
  }

  function customerById(id: string | null) {
    if (!id) return null;
    return customers.find((c) => c.id === id);
  }

  function shareOnWhatsApp(job: any) {
    const c = customerById(job.customer_id);
    const text =
      `🔧 *ChipLab Pro Job Card*\n` +
      `👤 Customer: ${c?.name || "-"} (${c?.phone || "-"})\n` +
      `📱 Device: ${job.device_model}\n` +
      `🆔 IMEI/Serial: ${job.imei || "-"}\n` +
      `📝 Issue: ${job.issue_summary}\n` +
      `📊 Status: ${job.status}\n` +
      `💰 Amount: ₹${job.amount || 0}\n` +
      `📌 Notes: ${job.notes || "-"}\n\n` +
      `— ChipLab Pro by AI Busketweelz`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }

  function exportCSV(rows: any[], filename: string) {
    if (!rows.length) return;
    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(","),
      ...rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? "")).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  const q = search.toLowerCase();
  const fCustomers = customers.filter((c) => c.name?.toLowerCase().includes(q) || c.phone?.includes(q));
  const fJobs = jobs.filter((j) =>
    j.device_model?.toLowerCase().includes(q) ||
    j.issue_summary?.toLowerCase().includes(q) ||
    j.imei?.includes(q)
  );
  const fParts = parts.filter((p) => p.part_name?.toLowerCase().includes(q));

  const pendingJobs = jobs.filter((j) => j.status !== "Delivered").length;

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) {
    return (
      <div>
        <section className="hero"><span className="tag">Repair Shop</span><h1>Shop</h1></section>
        <div className="card">
          <h3>🔒 Login ज़रूरी है</h3>
          <p className="muted">Shop use करने के लिए Google Login करें।</p>
          <Link href="/login" className="btn primary">Login करें</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 3 · Repair Shop Management</span>
        <h1>Shop Dashboard</h1>
      </section>

      <div className="grid" style={{ marginBottom: 14 }}>
        <div className="card"><span className="tag">Customers</span><p className="stat">{counts.customers}</p></div>
        <div className="card"><span className="tag">Pending Jobs</span><p className="stat">{pendingJobs}</p></div>
        <div className="card"><span className="tag">Total Jobs</span><p className="stat">{counts.jobs}</p></div>
        <div className="card"><span className="tag">Parts</span><p className="stat">{counts.parts}</p></div>
      </div>

      {msg && <div className="answer" style={{ marginBottom: 12 }}>{msg}</div>}

      <div className="card" style={{ marginBottom: 14 }}>
        <input className="field" placeholder="🔍 Search customer / job / IMEI / part..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="nav" style={{ marginBottom: 14 }}>
        <button className={tab === "customers" ? "active" : ""} onClick={() => setTab("customers")}>Customers ({counts.customers})</button>
        <button className={tab === "jobs" ? "active" : ""} onClick={() => setTab("jobs")}>Jobs ({counts.jobs})</button>
        <button className={tab === "parts" ? "active" : ""} onClick={() => setTab("parts")}>Parts ({counts.parts})</button>
      </div>

      {tab === "customers" && (
        <>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>नया Customer</h3>
            <div className="row">
              <input className="field" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="field" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <button className="btn primary" onClick={addCustomer}>Add</button>
              <button className="btn" onClick={() => exportCSV(customers, "customers.csv")}>⬇️ Export CSV</button>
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
          {customers.length >= limit && (
            <button className="btn primary" style={{ marginTop: 12 }} onClick={() => setLimit(limit + PAGE_SIZE)}>
              Load More ({PAGE_SIZE} और)
            </button>
          )}
        </>
      )}

      {tab === "jobs" && (
        <>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>नया Job Card</h3>
            <div className="row">
              <select className="field" value={jobCustomer} onChange={(e) => setJobCustomer(e.target.value)}>
                <option value="">-- Customer चुनें (Optional) --</option>
                {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <input className="field" placeholder="Device Model" value={device} onChange={(e) => setDevice(e.target.value)} />
              <input className="field" placeholder="Issue" value={issue} onChange={(e) => setIssue(e.target.value)} />
              <input className="field" placeholder="IMEI/Serial" value={imei} onChange={(e) => setImei(e.target.value)} />
              <input className="field" placeholder="Amount ₹" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
              <input className="field" placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
              <button className="btn primary" onClick={addJob}>Add</button>
              <button className="btn" onClick={() => exportCSV(jobs, "jobs.csv")}>⬇️ Export CSV</button>
            </div>
          </div>
          <div className="grid">
            {fJobs.length === 0 && <p className="muted">कोई job नहीं मिला।</p>}
            {fJobs.map((j) => {
              const c = customerById(j.customer_id);
              return (
                <div className="card" key={j.id}>
                  <span className="tag" style={{ color: j.status === "Delivered" ? "var(--green)" : "var(--cyan)" }}>{j.status}</span>
                  <h3>{j.device_model}</h3>
                  <p className="muted">{j.issue_summary}</p>
                  <p className="small">👤 {c ? `${c.name} (${c.phone || "-"})` : "No customer"}</p>
                  <p className="small">🆔 {j.imei || "-"} · 💰 ₹{j.amount || 0}</p>
                  <select className="field" value={j.status} onChange={(e) => updateStatus(j.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <div className="row" style={{ marginTop: 8 }}>
                    <button className="btn" onClick={() => shareOnWhatsApp(j)}>📲 WhatsApp</button>
                    <button className="btn" onClick={() => setPrintJob(j)}>🖨️ Print</button>
                    <button className="btn" onClick={() => del("job_cards", j.id)}>Delete</button>
                  </div>
                </div>
              );
            })}
          </div>
          {jobs.length >= limit && (
            <button className="btn primary" style={{ marginTop: 12 }} onClick={() => setLimit(limit + PAGE_SIZE)}>
              Load More ({PAGE_SIZE} और)
            </button>
          )}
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
              <button className="btn" onClick={() => exportCSV(parts, "parts.csv")}>⬇️ Export CSV</button>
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
          {parts.length >= limit && (
            <button className="btn primary" style={{ marginTop: 12 }} onClick={() => setLimit(limit + PAGE_SIZE)}>
              Load More ({PAGE_SIZE} और)
            </button>
          )}
        </>
      )}

      {printJob && (
        <div onClick={() => setPrintJob(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} className="card" style={{ maxWidth: 420, width: "100%", background: "#fff", color: "#111" }}>
            <h2 style={{ color: "#111" }}>🔧 ChipLab Pro — Job Card</h2>
            <p><strong>Job ID:</strong> {printJob.id?.slice(0, 8).toUpperCase()}</p>
            <p><strong>Customer:</strong> {customerById(printJob.customer_id)?.name || "-"}</p>
            <p><strong>Phone:</strong> {customerById(printJob.customer_id)?.phone || "-"}</p>
            <p><strong>Device:</strong> {printJob.device_model}</p>
            <p><strong>IMEI:</strong> {printJob.imei || "-"}</p>
            <p><strong>Issue:</strong> {printJob.issue_summary}</p>
            <p><strong>Status:</strong> {printJob.status}</p>
            <p><strong>Amount:</strong> ₹{printJob.amount || 0}</p>
            <p><strong>Notes:</strong> {printJob.notes || "-"}</p>
            <p style={{ fontSize: 12, color: "#555" }}>Date: {new Date().toLocaleString("en-IN")}</p>
            <div style={{ marginTop: 12 }}>
              <button className="btn primary" style={{ color: "#06121c" }} onClick={() => window.print()}>🖨️ Print / Save as PDF</button>
              <button className="btn" style={{ marginLeft: 8, background: "#eee", color: "#111", borderColor: "#ccc" }} onClick={() => setPrintJob(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return <AuthGuard><ShopInner /></AuthGuard>;
}
