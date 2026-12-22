"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft } from "lucide-react";

interface LoginFormProps {
  companyName: string;
  logoUrl: string;
}

export function LoginForm({ companyName, logoUrl }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login gagal.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Terjadi kesalahan koneksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sadiga-grid-bg flex min-h-screen items-center justify-center bg-surface-muted px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-secondary hover:text-brand-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Website Publik
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
          <div className="flex flex-col items-center text-center">
            <img
              src={logoUrl}
              alt={companyName}
              className="logo-blend h-16 w-16 rounded-xl object-contain"
            />
            <h1 className="mt-3 text-xl font-extrabold text-brand-primary">
              Admin Panel
            </h1>
            <p className="text-xs font-medium text-ink-secondary">
              {companyName}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-secondary">
                Email Admin
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sadigajayautama.com"
                className="w-full rounded-xl border border-slate-200 bg-surface-muted px-4 py-2.5 text-sm text-ink-primary outline-none focus:border-brand-accent focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-secondary">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-surface-muted px-4 py-2.5 text-sm text-ink-primary outline-none focus:border-brand-accent focus:bg-white"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-accent disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {loading ? "Memverifikasi..." : "Masuk ke Admin Panel"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
