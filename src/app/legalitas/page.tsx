import React from "react";
import Link from "next/link";
import {
  FileText,
  Download,
  ExternalLink,
  ShieldCheck,
  Building2,
  Calendar,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { getLegalDocuments, getSetting } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Legalitas Perusahaan",
  description:
    "Dokumen legalitas resmi CV. SADIGA JAYA UTAMA untuk kebutuhan verifikasi vendor dan administrasi pengadaan.",
};

export default async function LegalitasPage() {
  const [{ data: setting }, documents] = await Promise.all([
    getSetting(),
    getLegalDocuments(true),
  ]);

  return (
    <div className="bg-white">
      {/* Editorial Header */}
      <section className="relative overflow-hidden bg-brand-primary py-16 text-white lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 20%, #3b82f6 0%, transparent 45%), radial-gradient(circle at 10% 80%, #1d5ca8 0%, transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-100">
            <ShieldCheck className="h-4 w-4" />
            Terdaftar Resmi Kemenkum RI
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {setting.legalTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
            {setting.legalSubtitle}
          </p>
        </div>
      </section>

      {/* Summary Strip */}
      <section className="border-b border-slate-200 bg-surface-muted py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3.5">
            <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-secondary">
                Nomor AHU
              </p>
              <p className="mt-1 text-sm font-extrabold text-brand-primary">
                {setting.legalAhuNo || "-"}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-secondary">
                Dasar Akta
              </p>
              <p className="mt-1 text-sm font-extrabold text-brand-primary">
                {setting.legalAktaNo || "-"}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-secondary">
                Kedudukan Notaris
              </p>
              <p className="mt-1 text-sm font-extrabold text-brand-primary">
                {setting.legalNotary || "-"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Documents List + Preview */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {documents.length === 0 ? (
          <div className="border border-dashed border-slate-300 bg-surface-muted p-12 text-center text-sm text-ink-secondary">
            Belum ada dokumen legalitas yang ditampilkan. Tambahkan melalui
            Admin Panel → tab <strong>Legalitas</strong>.
          </div>
        ) : (
          documents.map((doc, idx) => (
            <Reveal key={doc.id} delay={idx * 100}>
              <div className="border border-slate-200 bg-white shadow-card">
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
                  {/* Metadata & Actions */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                        {doc.code}
                      </span>
                      <span className="h-px w-8 bg-slate-300" />
                      <span className="bg-brand-light px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-primary">
                        {doc.badge}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-brand-primary sm:text-3xl">
                      {doc.title}
                    </h2>
                    {doc.subtitle && (
                      <p className="mt-1.5 text-sm font-bold text-ink-primary">
                        {doc.subtitle}
                      </p>
                    )}
                    <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                      {doc.description}
                    </p>

                    <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-xs">
                      {doc.issuedDate && (
                        <div className="flex justify-between py-2.5">
                          <span className="font-semibold text-ink-secondary">
                            Tanggal Terbit
                          </span>
                          <span className="font-bold text-ink-primary">
                            {doc.issuedDate}
                          </span>
                        </div>
                      )}
                      {doc.notary && (
                        <div className="flex justify-between gap-4 py-2.5">
                          <span className="font-semibold text-ink-secondary">
                            Notaris
                          </span>
                          <span className="text-right font-bold text-ink-primary">
                            {doc.notary}
                          </span>
                        </div>
                      )}
                      {(doc.pages || doc.size) && (
                        <div className="flex justify-between py-2.5">
                          <span className="font-semibold text-ink-secondary">
                            Format / Ukuran
                          </span>
                          <span className="font-bold text-ink-primary">
                            PDF
                            {doc.pages ? ` • ${doc.pages}` : ""}
                            {doc.size ? ` (${doc.size})` : ""}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-brand-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-accent"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Buka Layar Penuh
                      </a>
                      <a
                        href={doc.fileUrl}
                        download={doc.filename || `${doc.title}.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-brand-primary transition-colors hover:border-brand-accent hover:bg-brand-light"
                      >
                        <Download className="h-4 w-4" />
                        Unduh PDF
                      </a>
                    </div>
                  </div>

                  {/* Embedded PDF Preview */}
                  <div className="lg:col-span-7">
                    <div className="overflow-hidden border border-slate-200 bg-surface-muted">
                      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-ink-secondary">
                        <span className="inline-flex items-center gap-2">
                          <FileText className="h-4 w-4 text-brand-primary" />
                          Preview Dokumen PDF
                        </span>
                        <span>{doc.pages || "PDF"}</span>
                      </div>
                      <iframe
                        src={`${doc.fileUrl}#toolbar=1&navpanes=0`}
                        title={doc.title}
                        className="h-[520px] w-full bg-white"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))
        )}

        {/* Bottom CTA */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 border-l-4 border-brand-primary bg-surface-muted p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-extrabold text-brand-primary">
                Butuh Dokumen Pendukung Pengadaan Lainnya?
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Hubungi tim administrasi {setting.companyName} untuk permintaan
                surat penawaran, faktur, atau verifikasi vendor.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl({
                  phone: setting.waSoftware,
                  companyName: setting.companyName,
                  customMessage: `Halo tim ${setting.companyName}, saya membutuhkan informasi dokumen legalitas/administrasi pengadaan.`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi via WhatsApp
              </a>
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-brand-primary hover:border-brand-accent"
              >
                Halaman Kontak
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
