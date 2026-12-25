"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IndustryDTO, SettingDTO } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/utils";

interface SiteFooterProps {
  setting: SettingDTO;
  industries: IndustryDTO[];
}

export function SiteFooter({ setting, industries }: SiteFooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  return (
    <footer className="border-t border-slate-200 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        {/* Moonex Giant Editorial CTA */}
        <div className="mb-16 grid items-end gap-8 border-b border-slate-300 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Mari Berdiskusi
            </p>
            <a
              href={buildWhatsAppUrl({
                phone: setting.waSoftware,
                companyName: setting.companyName,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-4 text-4xl font-extrabold tracking-tight text-brand-primary transition-colors hover:text-brand-accent sm:text-5xl lg:text-6xl"
            >
              <span>Mulai Proyek Anda</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="h-9 w-9 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:translate-x-1.5 sm:h-11 sm:w-11"
                viewBox="0 0 17 17"
              >
                <path d="M16 .997V10h-1V2.703L4.683 13l-.707-.708L14.291 1.997H6.975v-1H16z" />
              </svg>
            </a>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a
              href={`mailto:${setting.email}`}
              className="text-lg font-bold text-ink-primary hover:text-brand-accent"
            >
              {setting.email}
            </a>
            <p className="mt-2 text-sm text-ink-secondary">{setting.address}</p>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 inline-flex items-center gap-3">
              <img
                src={setting.logoUrl}
                alt={setting.companyName}
                className="h-12 w-12 object-contain"
              />
              <span className="text-sm font-extrabold uppercase tracking-[0.06em] text-brand-primary">
                {setting.companyName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Partner penyedia solusi Elektronik dan Mebeler berkualitas untuk
              sekolah, asrama, instansi, dan perkantoran di Indonesia.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-ink-secondary">
              <li>
                <Link href="/" className="hover:text-brand-accent">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-brand-accent">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link href="/info" className="hover:text-brand-accent">
                  Info &amp; Event
                </Link>
              </li>
              <li>
                <Link href="/legalitas" className="hover:text-brand-accent">
                  Legalitas Perusahaan
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-brand-accent">
                  Kontak Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
              Industri
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-ink-secondary">
              {industries.slice(0, 5).map((ind) => (
                <li key={ind.id}>
                  <Link
                    href={`/industri/${ind.slug}`}
                    className="hover:text-brand-accent"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Contacts */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
              WhatsApp Sales
            </h3>
            <ul className="space-y-3 text-sm font-semibold text-ink-primary">
              <li>
                <a
                  href={buildWhatsAppUrl({
                    phone: setting.waSoftware,
                    companyName: setting.companyName,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent"
                >
                  +{setting.waSoftware}
                  <span className="block text-xs font-normal text-ink-secondary">
                    Elektronik &amp; IT
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl({
                    phone: setting.waHardware,
                    companyName: setting.companyName,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent"
                >
                  +{setting.waHardware}
                  <span className="block text-xs font-normal text-ink-secondary">
                    Mebeler Sekolah &amp; Asrama
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-300 pt-6 text-xs uppercase tracking-[0.1em] text-ink-secondary sm:flex-row">
          <p>
            © {new Date().getFullYear()} {setting.companyName}
          </p>
          <p>Elektronik &amp; Mebeler</p>
        </div>
      </div>
    </footer>
  );
}
