import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { getIndustries, getPosts, getProducts, getSetting } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { buildWhatsAppUrl, formatDateID } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { MarqueeTicker } from "@/components/motion/MarqueeTicker";
import { IndustryInteractiveList } from "@/components/motion/IndustryInteractiveList";

export const dynamic = "force-dynamic";

const ArrowDiag = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    className={className}
    viewBox="0 0 17 17"
  >
    <path d="M16 .997V10h-1V2.703L4.683 13l-.707-.708L14.291 1.997H6.975v-1H16z" />
  </svg>
);

export default async function HomePage() {
  const [{ data: setting }, industries, allProducts, posts] = await Promise.all(
    [getSetting(), getIndustries(), getProducts(), getPosts()]
  );

  const featuredProducts = allProducts.filter((p) => p.isFeatured);
  const softwareCount = allProducts.filter((p) => p.type === "SOFTWARE").length;
  const hardwareCount = allProducts.filter((p) => p.type === "HARDWARE").length;
  const serviceCount = allProducts.filter((p) => p.type === "SERVICE").length;

  const tickerItems = [
    "Software Enterprise",
    "Hardware Resmi",
    "Service & Implementasi",
    ...industries.map((i) => i.name),
  ];

  return (
    <div className="bg-white">
      {/* 1. MOONEX HERO SHOWCASE (INTERACTIVE BLUE EDITION) */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 22%, #3b82f6 0%, transparent 45%), radial-gradient(circle at 12% 88%, #1d5ca8 0%, transparent 50%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-28">
          <div className="lg:col-span-8">
            <p className="animate-sju-hero-1 text-xs font-bold uppercase tracking-[0.22em] text-blue-200">
              {setting.companyName}
            </p>
            <h1 className="animate-sju-hero-2 mt-5 text-5xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
              Solusi Software, Hardware &amp; Service Terpadu
            </h1>
            <p className="animate-sju-hero-3 mt-6 max-w-xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Kami membantu bisnis retail, F&amp;B, manufaktur, dan perkantoran
              berkembang lebih cepat lewat ekosistem teknologi yang stabil dan
              terintegrasi.
            </p>
            <div className="animate-sju-hero-4 mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/produk"
                className="moonex-arrow-link bg-white px-7 py-4 text-xs text-brand-primary transition-transform duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-brand-primary"
              >
                Jelajahi Katalog
                <ArrowDiag className="h-3.5 w-3.5" />
              </Link>
              <a
                href={buildWhatsAppUrl({
                  phone: setting.waSoftware,
                  companyName: setting.companyName,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="moonex-arrow-link border-b border-white/50 pb-1 text-xs text-white hover:border-blue-200 hover:text-blue-200"
              >
                Konsultasi WhatsApp
                <ArrowDiag className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="animate-sju-hero-4 lg:col-span-4">
            <div className="animate-sju-float bg-white p-6 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
              <div className="aspect-[4/3] overflow-hidden bg-surface-muted p-4">
                <img
                  src={setting.logoUrl}
                  alt={setting.companyName}
                  className="logo-blend h-full w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-bold uppercase tracking-[0.12em] text-brand-primary">
                <span>Ekosistem Resmi</span>
                <span className="text-brand-accent">ID • 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <MarqueeTicker items={tickerItems} />

      {/* 2. MOONEX CALL-TO-COUNTER STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-6">
            <a
              href={buildWhatsAppUrl({
                phone: setting.waSoftware,
                companyName: setting.companyName,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-5"
            >
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-300 text-brand-primary transition-colors group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-white">
                <span
                  aria-hidden="true"
                  className="animate-sju-pulse-ring absolute inset-0 rounded-full border border-brand-accent/60"
                />
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                  Hubungi Kami Langsung
                </span>
                <span className="mt-1 block text-2xl font-extrabold tracking-tight text-brand-primary transition-colors group-hover:text-brand-accent sm:text-3xl">
                  +{setting.waSoftware}
                </span>
              </div>
            </a>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-3 gap-6 lg:col-span-6">
            <div>
              <p className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
                <CountUp end={allProducts.length} />
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-ink-secondary">
                Total Produk
              </p>
            </div>
            <div>
              <p className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
                <CountUp end={industries.length} />
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-ink-secondary">
                Sektor Industri
              </p>
            </div>
            <div>
              <p className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
                24/7
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-ink-secondary">
                Dukungan Tim
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="moonex-divider" />
      </div>

      {/* 3. MOONEX LARGE HEADING + DIAGONAL ARROW */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pb-20 lg:pt-28">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 className="moonex-heading text-4xl font-extrabold sm:text-6xl lg:text-[4.25rem]">
              Ekosistem Teknologi &amp; Solusi Bisnis
            </h2>
          </Reveal>
          <Reveal
            delay={150}
            direction="left"
            className="hidden justify-end lg:col-span-4 lg:flex"
          >
            <ArrowDiag className="h-20 w-20 text-brand-primary transition-transform duration-500 hover:-translate-y-2 hover:translate-x-2 hover:text-brand-accent" />
          </Reveal>
        </div>
      </section>

      {/* 4. MOONEX "WHAT WE DO" — 3 PILLAR LIST WITH STAGGER REVEAL */}
      <section className="bg-surface-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                Apa Yang Kami Sediakan
              </p>
              <h2 className="moonex-heading mt-3 text-4xl font-extrabold sm:text-5xl">
                3 Pilar Solusi
              </h2>
            </div>
            <Link
              href="/produk"
              className="moonex-arrow-link text-xs text-brand-primary"
            >
              Semua Solusi
              <ArrowDiag className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Software",
                count: softwareCount,
                href: "/produk?type=SOFTWARE",
                items: [
                  "POS Cloud Multi-Cabang",
                  "WMS & Manajemen Stok",
                  "Pelaporan Keuangan Real-time",
                  "Integrasi API & Mobile",
                ],
              },
              {
                num: "02",
                title: "Hardware",
                count: hardwareCount,
                href: "/produk?type=HARDWARE",
                items: [
                  "Thermal Printer 80mm",
                  "Barcode Scanner 1D / 2D",
                  "Terminal POS All-in-One",
                  "Garansi Resmi & Ready Stock",
                ],
              },
              {
                num: "03",
                title: "Service",
                count: serviceCount,
                href: "/produk?type=SERVICE",
                items: [
                  "Implementasi & Setup Sistem",
                  "Migrasi Data Operasional",
                  "Training Tim & Kasir",
                  "Maintenance & Dukungan SLA",
                ],
              },
            ].map((pillar, i) => (
              <Reveal
                key={pillar.num}
                delay={i * 110}
                className="group flex flex-col transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                  {pillar.num} / {pillar.count} Produk
                </span>
                <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-primary transition-colors group-hover:text-brand-accent">
                  {pillar.title}
                </h3>
                <div className="my-6 h-px w-full bg-slate-300 transition-colors group-hover:bg-brand-accent" />
                <ul className="flex-1 space-y-3 text-base font-medium text-ink-primary">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="transition-transform duration-200 hover:translate-x-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={pillar.href}
                  className="moonex-arrow-link mt-8 text-xs text-brand-primary"
                >
                  Lihat {pillar.title}
                  <ArrowDiag className="h-3.5 w-3.5" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MOONEX "LATEST WORKS" — PRODUK UNGGULAN */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="moonex-heading text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            Produk Unggulan
          </h2>
          <Link
            href="/produk"
            className="moonex-arrow-link text-sm text-ink-primary"
          >
            Semua Produk
            <ArrowDiag className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.slice(0, 6).map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 100}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. EKOSISTEM INDUSTRI (INTERACTIVE BLUE HOVER PREVIEW) */}
      <section className="bg-brand-primary py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              Navigasi Berbasis Solusi
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Ekosistem Industri
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <IndustryInteractiveList industries={industries} />
          </Reveal>
        </div>
      </section>

      {/* 7. INFO, BERITA & EVENT */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="moonex-heading text-4xl font-extrabold sm:text-5xl">
              Info &amp; Event
            </h2>
            <Link
              href="/info"
              className="moonex-arrow-link text-sm text-ink-primary"
            >
              Semua Artikel
              <ArrowDiag className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {posts.slice(0, 3).map((post, i) => (
              <Reveal key={post.id} delay={i * 110}>
                <Link
                  href={`/info/${post.slug}`}
                  className="group flex h-full flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-surface-muted">
                    <img
                      src={
                        post.imageUrl ||
                        "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/posts/post-1.png"
                      }
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col border-b border-slate-200 pb-6 pt-5 transition-colors group-hover:border-brand-accent">
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="text-brand-accent">{post.category}</span>
                      <span className="text-slate-300">/</span>
                      <span className="text-ink-secondary">
                        {post.eventDate
                          ? formatDateID(post.eventDate)
                          : formatDateID(post.createdAt)}
                      </span>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-xl font-bold leading-snug text-ink-primary transition-colors group-hover:text-brand-primary">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
