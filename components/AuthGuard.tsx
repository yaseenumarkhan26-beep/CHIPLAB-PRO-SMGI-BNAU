"use client";
import { useUser } from "@/lib/auth";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  // Demo mode: बिना login भी सभी modules खुलेंगे
  // Progress/Save features login के बाद ही काम करेंगे
  useUser();
  return <>{children}</>;
}
