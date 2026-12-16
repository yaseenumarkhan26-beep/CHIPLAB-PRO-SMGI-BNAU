"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/lib/auth";

const links = [
  { href: "/fault-detective", label: "Fault AI" },
  { href: "/virtual-board", label: "Virtual Board" },
  { href: "/case-studies", label: "Cases" },
  { href: "/components", label: "Components" },
  { href: "/shop", label: "Shop" },
  { href: "/multimeter", label: "Multimeter" },
  { href: "/teacher", label: "Teacher" },
  { href: "/assessment", label: "Assessment" },
];

export default function Nav() {
  const path = usePathname();
  const { user } = useUser();
  return (
    <nav className="nav">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>
          {l.label}
        </Link>
      ))}
      {user ? (
        <Link href="/login" className="active">Logout</Link>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </nav>
  );
