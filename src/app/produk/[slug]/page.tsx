import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Download,
  MessageCircle,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { getProductBySlug, getSetting } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import {
  buildWhatsAppUrl,
  getWhatsAppNumberByType,
  PRODUCT_TYPE_BADGE_CLASSES,
  PRODUCT_TYPE_LABELS,
} from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produk Tidak Ditemukan" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, { data: setting }] = await Promise.all([
    getProductBySlug(slug),
    getSetting(),
  ]);

  if (!product) {
    notFound();
  }

  const targetWaNumber = getWhatsAppNumberByType(product.type, setting);
  const waUrl = buildWhatsAppUrl({
    phone: targetWaNumber,
    companyName: setting.companyName,
    productName: product.name,
  });

  const paragraphs = product.description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <Link
        href="/produk"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-secondary hover:text-brand-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Katalog Produk
      </Link>

      {/* Top Showcase */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-surface-muted shadow-card">
            <img
              src={product.imageUrl || "/assets/img/portfolio/work-1.png"}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                PRODUCT_TYPE_BADGE_CLASSES[product.type]
              }`}
            >
              {PRODUCT_TYPE_LABELS[product.type]}
            </span>
            {product.isFeatured && (
              <span className="inline-flex rounded-full bg-brand-primary px-3 py-1 text-xs font-semibold text-white">
                Produk Unggulan
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {product.summary}
          </p>

          {/* Industries */}
          {product.industries.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-secondary">
                <Layers className="h-3.5 w-3.5 text-brand-primary" />
                Cocok untuk Industri
              </p>
              <div className="flex flex-wrap gap-2">
                {product.industries.map((ind) => (
                  <Link
                    key={ind.id}
                    href={`/industri/${ind.slug}`}
                    className="rounded-full border border-slate-200 bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary transition-colors hover:border-brand-accent hover:bg-brand-light"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Diskusi Sekarang
            </a>
            {product.brochureUrl && (
              <a
                href={product.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/20 bg-white px-6 py-3.5 text-sm font-bold text-brand-primary transition-colors hover:border-brand-accent hover:bg-brand-light"
              >
                <Download className="h-4 w-4" />
                Unduh Brosur PDF
              </a>
            )}
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-secondary">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Terhubung langsung ke tim sales{" "}
            {product.type === "HARDWARE" ? "Hardware" : "Software & Service"}{" "}
            ({setting.companyName}).
          </p>
        </div>
      </div>

      {/* Description & Technical Specs */}
      <div className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-extrabold text-brand-primary">
            Deskripsi Lengkap
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
          <h2 className="text-xl font-extrabold text-brand-primary">
            Spesifikasi Teknis
          </h2>
          {product.specs.length === 0 ? (
            <p className="mt-4 text-sm text-ink-secondary">
              Hubungi tim kami untuk lembar spesifikasi teknis terbaru.
            </p>
          ) : (
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  {product.specs.map((spec, idx) => (
                    <tr
                      key={`${spec.label}-${idx}`}
                      className={idx % 2 === 0 ? "bg-surface-muted/60" : "bg-white"}
                    >
                      <th className="w-2/5 px-4 py-3 font-semibold text-ink-primary">
                        {spec.label}
                      </th>
                      <td className="px-4 py-3 text-ink-secondary">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Related Products (Cross-selling) */}
      {product.relatedTo && product.relatedTo.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Rekomendasi Ekosistem
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-primary">
              Produk Terkait
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.relatedTo.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
