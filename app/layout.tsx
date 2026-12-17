import "./globals.css";
import Nav from "@/components/Nav";
import RegisterSW from "@/components/RegisterSW";

export const metadata = {
  title: "ChipLab Pro",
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
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#27d8e8" />
      </head>
      <body>
        <div className="shell">
          <header className="top">
            <div className="brand">Chip<span>Lab</span> Pro</div>
            <Nav />
          </header>
          {children}
          <footer style={{ textAlign: "center" }}>
            <div className="row" style={{ justifyContent: "center", marginBottom: 10 }}>
              <a href="/about">About</a>
              <a href="/disclaimer">Disclaimer</a>
              <a href="/privacy">Privacy</a>
              <a href="/pricing">Pricing</a>
            </div>
            © ChipLab Pro · Safe diagnostic learning
          </footer>
        </div>
        <RegisterSW />
      </body>
    </html>
  );
}
