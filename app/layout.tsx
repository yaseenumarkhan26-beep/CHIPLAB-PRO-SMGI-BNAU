import "./globals.css";
import Nav from "@/components/Nav";
export const metadata = { title: "ChipLab Pro", description: "Mobile Repair Learning Platform" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi"><body><div className="shell">
      <header className="top"><div className="brand">Chip<span>Lab</span> Pro</div><Nav /></header>
      {children}
      <footer>© ChipLab Pro · Safe diagnostic learning</footer>
    </div></body></html>
  );
}
