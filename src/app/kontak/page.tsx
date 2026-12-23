import React from "react";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { getSetting } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi tim CV. SADIGA JAYA UTAMA untuk konsultasi produk Elektronik dan Mebeler.",
};

export default async function KontakPage() {
  const { data: setting } = await getSetting();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-3xl border border-slate-200/80 bg-gradient-to-r from-brand-light to-white p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
          Hubungi Kami
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
          Kontak {setting.companyName}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
          Tim kami siap membantu Anda merencanakan kebutuhan teknologi terbaik
          untuk pertumbuhan bisnis.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Address & Email */}
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-ink-primary">
                Alamat Kantor
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                {setting.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-ink-primary">Email Resmi</h2>
              <a
                href={`mailto:${setting.email}`}
                className="mt-1 block text-sm font-semibold text-brand-accent hover:underline"
              >
                {setting.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-ink-primary">
                Jam Operasional
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Senin – Sabtu, 08:30 – 17:30 WIB
              </p>
            </div>
          </div>
        </div>

        {/* WA Software & Service */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div>
            <span className="inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
              Elektronik &amp; IT
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-brand-primary">
              Sales Elektronik &amp; Perangkat IT
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Konsultasi pengadaan Laptop, PC All-in-One, Interactive Flat
              Panel (IFP), dan dukungan garansi resmi.
            </p>
            <p className="mt-4 text-lg font-bold text-ink-primary">
              +{setting.waSoftware}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl({
              phone: setting.waSoftware,
              companyName: setting.companyName,
              customMessage: `Halo tim Elektronik & IT ${setting.companyName}, saya ingin berdiskusi mengenai pengadaan perangkat untuk kebutuhan kami.`,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Chat WhatsApp Elektronik
          </a>
        </div>

        {/* WA Hardware */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div>
            <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              Mebeler
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-brand-primary">
              Sales Mebeler Sekolah &amp; Asrama
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Tanyakan ketersediaan stok, pemesanan kustom, harga set meja kursi
              siswa, lemari arsip, ranjang susun, dan lemari santri.
            </p>
            <p className="mt-4 text-lg font-bold text-ink-primary">
              +{setting.waHardware}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl({
              phone: setting.waHardware,
              companyName: setting.companyName,
              customMessage: `Halo tim Mebeler ${setting.companyName}, saya ingin menanyakan harga dan ketersediaan mebeler sekolah/asrama.`,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-accent"
          >
            <MessageCircle className="h-4 w-4" />
            Chat WhatsApp Mebeler
          </a>
        </div>
      </div>
    </div>
  );
}
