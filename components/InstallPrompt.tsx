"use client";
import { useEffect, useState } from "react";

type BIPEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [show, setShow] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;
    if (standalone) {
      setInstalled(true);
      return;
    }

    const ua = window.navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    setIsIOS(ios);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
      setTimeout(() => setShow(true), 1000);
    };
    window.addEventListener("beforeinstallprompt", handler);

    if (ios) setTimeout(() => setShow(true), 1500);

    const onInstalled = () => {
      setInstalled(true);
      setShow(false);
    };
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function installNow() {
    if (!deferred) return;
    try {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") {
        setShow(false);
        setInstalled(true);
      } else {
        setShow(false);
      }
    } catch {}
    setDeferred(null);
  }

  if (installed || !show) return null;

  if (!isIOS && deferred) {
    return (
      <div
        style={{
          position: "fixed",
          left: 12,
          right: 12,
          bottom: 12,
          background: "linear-gradient(135deg,#0d2238,#0a1a2b)",
          border: "1px solid var(--cyan)",
          borderRadius: 14,
          padding: "12px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 8px 30px rgba(0,0,0,.55)",
          zIndex: 10000,
        }}
      >
        <img
          src="/icon.png"
          alt="ChipLab Pro"
          style={{ width: 44, height: 44, borderRadius: 10, border: "1px solid var(--cyan)" }}
        />
        <div style={{ flex: 1 }}>
          <strong style={{ color: "var(--cyan)", fontSize: 14 }}>ChipLab Pro Install करें</strong>
          <p className="small" style={{ margin: "2px 0 0" }}>1 tap में Home Screen पर App खुलेगा</p>
        </div>
        <button className="btn" onClick={() => setShow(false)}>✖</button>
        <button className="btn primary" onClick={installNow}>Install</button>
      </div>
    );
  }

  if (isIOS) {
    return (
      <div
        style={{
          position: "fixed",
          left: 12,
          right: 12,
          bottom: 12,
          background: "linear-gradient(135deg,#0d2238,#0a1a2b)",
          border: "1px solid var(--cyan)",
          borderRadius: 14,
          padding: "12px 14px",
          boxShadow: "0 8px 30px rgba(0,0,0,.55)",
          zIndex: 10000,
        }}
      >
        <div className="row" style={{ alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <strong style={{ color: "var(--cyan)", fontSize: 14 }}>iPhone में Install करें</strong>
            <p className="small" style={{ marginTop: 6 }}>
              Safari में नीचे <strong>Share ⬆️</strong> दबाएँ → <strong>Add to Home Screen</strong> चुनें → <strong>Add</strong> दबाएँ।
            </p>
          </div>
          <button className="btn" onClick={() => setShow(false)}>✖</button>
        </div>
      </div>
    );
  }

  return null;
}
