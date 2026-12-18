import "./globals.css";
import SoundToggle from "@/components/SoundToggle";
import Nav from "@/components/Nav";
import RegisterSW from "@/components/RegisterSW";
import InstallPrompt from "@/components/InstallPrompt";

const CHANNEL_URL = "https://youtube.com/@al-busketweelz";

export const metadata = {
  title: "ChipLab Pro by AI Busketweelz",
  description: "Mobile Repair Learning Platform — AI Fault Detective, 20 Chapters, UART Log Analyzer, Multimeter Simulator, Pro Course & Repair Shop",
  manifest: "/manifest.json",
  themeColor: "#27d8e8",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ChipLab Pro",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <meta name="theme-color" content="#27d8e8" />
      </head>
      <body>
        <div className="shell">
          <header className="top">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="AI Busketweelz YouTube Channel"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 10px",
                  borderRadius: 10,
                  border: "1px solid var(--cyan)",
                  color: "var(--cyan)",
                  fontWeight: 700,
                  fontSize: 13,
                  textDecoration: "none",
                }}
              >
                ▶️ AI Busketweelz
              </a>
              <a href="/" className="brand" style={{ textDecoration: "none" }}>
                Chip<span>Lab</span> Pro
              </a>
            </div>
            <Nav />
          </header>
          {children}
<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
  <SoundToggle />
  <Nav />
</div>
          <footer style={{ textAlign: "center" }}>
            <div className="row" style={{ justifyContent: "center", marginBottom: 10 }}>
              <a href="/about">About</a>
              <a href="/disclaimer">Disclaimer</a>
              <a href="/privacy">Privacy</a>
              <a href="/pricing">Pricing</a>
              <a href="/videos">Videos</a>
            </div>
            © ChipLab Pro by AI Busketweelz · Safe diagnostic learning
          </footer>
        </div>
        <RegisterSW />
        <InstallPrompt />
      </body>
    </html>
  );
}
