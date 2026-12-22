import React from "react";
import Link from "next/link";
import { getIndustries, getProducts } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ProductType } from "@/lib/types";
import { Search } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Katalog Produk",
  description:
    "Jelajahi seluruh produk Software, Hardware, dan Service dari CV. SADIGA JAYA UTAMA.",
};

const TABS: Array<{ key: "ALL" | ProductType; label: string }> = [
  { key: "ALL", label: "Semua" },
  { key: "SOFTWARE", label: "Software" },
  { key: "HARDWARE", label: "Hardware" },
  { key: "SERVICE", label: "Service" },
];

export default async function ProdukPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; industri?: string; q?: string }>;
}) {
  const params = await searchParams;
  const rawType = (params.type || "ALL").toUpperCase();
  const activeType: "ALL" | ProductType =
    rawType === "SOFTWARE" || rawType === "HARDWARE" || rawType === "SERVICE"
      ? rawType
      : "ALL";
  const activeIndustry = params.industri || "";
  const query = params.q?.trim() || "";

  const [industries, products] = await Promise.all([
    getIndustries(),
    getProducts({
      type: activeType,
      industrySlug: activeIndustry || undefined,
      query: query || undefined,
    }),
  ]);

  const buildUrl = (next: {
    type?: string;
    industri?: string;
    q?: string;
  }) => {
    const sp = new URLSearchParams();
    const t = next.type ?? activeType;
    const ind = next.industri ?? activeIndustry;
    const q = next.q ?? query;
    if (t && t !== "ALL") sp.set("type", t);
    if (ind) sp.set("industri", ind);
    if (q) sp.set("q", q);
    const qs = sp.toString();
    return qs ? `/produk?${qs}` : "/produk";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-3xl border border-slate-200/80 bg-gradient-to-r from-brand-light to-white p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
          Katalog Ekosistem
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
          Produk &amp; Solusi
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
          Temukan kombinasi Software, Hardware, dan Service yang tepat sesuai
          kebutuhan sektor industri bisnis Anda.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Type Tabs */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = activeType === tab.key;
            return (
              <Link
                key={tab.key}
                href={buildUrl({ type: tab.key })}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                  active
                    ? "bg-brand-primary text-white"
                    : "bg-surface-muted text-ink-secondary hover:bg-brand-light hover:text-brand-primary"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Search & Industry Chips */}
        <form action="/produk" method="GET" className="flex flex-1 gap-2 lg:max-w-md">
          {activeType !== "ALL" && (
            <input type="hidden" name="type" value={activeType} />
          )}
          {activeIndustry && (
            <input type="hidden" name="industri" value={activeIndustry} />
          )}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Cari produk..."
              className="w-full rounded-xl border border-slate-200 bg-surface-muted py-2 pl-9 pr-3 text-sm text-ink-primary outline-none focus:border-brand-accent focus:bg-white"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-accent"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Industry Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink-secondary">
          Industri:
        </span>
        <Link
          href={buildUrl({ industri: "" })}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            !activeIndustry
              ? "border-brand-primary bg-brand-primary text-white"
              : "border-slate-200 bg-white text-ink-secondary hover:border-brand-accent hover:text-brand-primary"
          }`}
        >
          Semua Industri
        </Link>
        {industries.map((ind) => (
          <Link
            key={ind.id}
            href={buildUrl({ industri: ind.slug })}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              activeIndustry === ind.slug
                ? "border-brand-primary bg-brand-primary text-white"
                : "border-slate-200 bg-white text-ink-secondary hover:border-brand-accent hover:text-brand-primary"
            }`}
          >
            {ind.name}
          </Link>
        ))}
      </div>

      {/* Results Grid */}
      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-surface-muted p-12 text-center">
          <h2 className="text-lg font-bold text-ink-primary">
            Produk tidak ditemukan
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Coba ubah filter tipe, industri, atau kata kunci pencarian Anda.
          </p>
          <Link
            href="/produk"
            className="mt-4 inline-flex rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reset Filter
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
