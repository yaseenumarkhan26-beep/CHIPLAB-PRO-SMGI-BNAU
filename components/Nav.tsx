"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useUser } from "@/lib/auth";

const links = [
  { href: "/search", label: "🔍 Search" },
  { href: "/fault-detective", label: "Fault AI" },
  { href: "/virtual-board", label: "Virtual Board" },
  { href: "/case-studies", label: "Cases" },
  { href: "/flashcards", label: "🃏 Flashcards" },
  { href: "/certificate", label: "📜 Certificate" },
  { href: "/components", label: "Components" },
  { href: "/shop", label: "Shop" },
  { href: "/multimeter", label: "Multimeter" },
  { href: "/uart-analyzer", label: "UART AI" },
  { href: "/practice", label: "🎮 Practice Lab" },
  { href: "/boardview", label: "🔍 Boardview" },
  { href: "/pro-course", label: "Pro Course" },
  { href: "/teacher", label: "Teacher" },
  { href: "/assessment", label: "Assessment" },
  { href: "/achievements", label: "🏆 Badges" },
  { href: "/leaderboard", label: "🏆 Leaderboard" },
  { href: "/community", label: "🗣️ Community" },
  { href: "/videos", label: "🎥 Videos" },
{ href: "/final-exam", label: "🏁 Final Exam" },
  { href: "/logs", label: "📜 Logs" },
  { href: "/pricing", label: "💳 Pricing" },
];

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  const { user } = useUser();

  return (
    <nav className="nav">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>
          {l.label}
        </Link>
      ))}
      {user ? (
        <button onClick={async () => { await signOut(); router.push("/login"); }}>
          Logout
        </button>
      ) : (
        <Link href="/login" className={path === "/login" ? "active" : ""}>
          Login
        </Link>
      )}
    </nav>
  );
}
