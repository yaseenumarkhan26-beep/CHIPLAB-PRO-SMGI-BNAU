"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUser } from "@/lib/auth";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();
  useEffect(() => { if (!loading && !user) router.replace("/login"); }, [loading, user, router]);
  if (loading) return <p className="muted">Loading...</p>;
  if (!user) return null;
  return <>{children}</>;
}

