import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getIndustryBySlug, getSetting } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getIndustryBySlug(slug);
  if (!result) return { title: "Industri Tidak Ditemukan" };
  return {
    title: `Solusi ${result.industry.name}`,
    description: result.industry.description || undefined,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [result, { data: setting }] = await Promise.all([
    getIndustryBySlug(slug),
    getSetting(),
  ]);

  if (!result) {
    notFound();
  }

  const { industry, products } = result;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-secondary hover:text-brand-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </Link>

      <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-light to-white p-6 shadow-card sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
            Solusi Industri
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
            {industry.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {industry.description ||
              `Ekosistem produk terintegrasi dari ${setting.companyName} untuk sektor ${industry.name}.`}
          </p>
          <div className="mt-6">
            <a
              href={buildWhatsAppUrl({
                phone: setting.waSoftware,
                companyName: setting.companyName,
                customMessage: `Halo tim ${setting.companyName}, saya tertarik dengan paket solusi untuk industri *${industry.name}*.`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white hover:bg-brand-accent"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Solusi {industry.name}
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <img
              src={industry.imageUrl || "/assets/img/portfolio/work-1.png"}
              alt={industry.name}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-extrabold text-brand-primary">
          Produk Terhubung ({products.length})
        </h2>
        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-surface-muted p-10 text-center text-sm text-ink-secondary">
            Belum ada produk yang dihubungkan ke industri ini.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
