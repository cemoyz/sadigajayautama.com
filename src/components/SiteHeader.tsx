"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Lock } from "lucide-react";

interface SiteHeaderProps {
  companyName: string;
  logoUrl: string;
  industries: Array<{ name: string; slug: string }>;
}

export function SiteHeader({
  companyName,
  logoUrl,
  industries,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden">
            <img
              src={logoUrl}
              alt={companyName}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="block text-sm font-extrabold uppercase tracking-[0.06em] text-brand-primary sm:text-base">
              {companyName}
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Elektronik &amp; Mebeler
            </span>
          </div>
        </Link>

        {/* Desktop Nav — Moonex Uppercase Editorial Style */}
        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            href="/"
            className={`text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
              isActive("/")
                ? "text-brand-accent"
                : "text-ink-primary hover:text-brand-accent"
            }`}
          >
            Beranda
          </Link>
          <Link
            href="/produk"
            className={`text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
              isActive("/produk")
                ? "text-brand-accent"
                : "text-ink-primary hover:text-brand-accent"
            }`}
          >
            Produk
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                isActive("/industri")
                  ? "text-brand-accent"
                  : "text-ink-primary hover:text-brand-accent"
              }`}
            >
              Industri
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {dropdownOpen && (
              <div className="absolute left-0 top-full w-64 pt-3">
                <div className="border border-slate-200 bg-white p-2 shadow-cardHover">
                  {industries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industri/${ind.slug}`}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-ink-primary transition-colors hover:bg-brand-light hover:text-brand-primary"
                    >
                      {ind.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/info"
            className={`text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
              isActive("/info")
                ? "text-brand-accent"
                : "text-ink-primary hover:text-brand-accent"
            }`}
          >
            Info
          </Link>
          <Link
            href="/legalitas"
            className={`text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
              isActive("/legalitas")
                ? "text-brand-accent"
                : "text-ink-primary hover:text-brand-accent"
            }`}
          >
            Legalitas
          </Link>
          <Link
            href="/kontak"
            className={`text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
              isActive("/kontak")
                ? "text-brand-accent"
                : "text-ink-primary hover:text-brand-accent"
            }`}
          >
            Kontak
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-secondary transition-colors hover:text-brand-primary"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin
          </Link>
          <Link
            href="/kontak"
            className="inline-flex items-center gap-2 bg-brand-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-accent"
          >
            Konsultasi
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="h-3 w-3"
              viewBox="0 0 17 17"
            >
              <path d="M16 .997V10h-1V2.703L4.683 13l-.707-.708L14.291 1.997H6.975v-1H16z" />
            </svg>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center border border-slate-200 p-2 text-ink-primary lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col space-y-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-ink-primary hover:bg-surface-muted"
            >
              Beranda
            </Link>
            <Link
              href="/produk"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-ink-primary hover:bg-surface-muted"
            >
              Produk
            </Link>
            <div className="bg-surface-muted p-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-accent">
                Industri
              </p>
              <div className="flex flex-col space-y-1.5">
                {industries.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industri/${ind.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-brand-primary hover:text-brand-accent"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/info"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-ink-primary hover:bg-surface-muted"
            >
              Info
            </Link>
            <Link
              href="/legalitas"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-ink-primary hover:bg-surface-muted"
            >
              Legalitas
            </Link>
            <Link
              href="/kontak"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-ink-primary hover:bg-surface-muted"
            >
              Kontak
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-brand-primary px-4 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white"
            >
              <Lock className="h-4 w-4" />
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
