"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

interface FloatingWhatsAppProps {
  phone: string;
  companyName: string;
}

export function FloatingWhatsApp({
  phone,
  companyName,
}: FloatingWhatsAppProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  const href = buildWhatsAppUrl({ phone, companyName });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi via WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-700"
    >
      <span
        aria-hidden="true"
        className="animate-sju-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2 border-emerald-400"
      />
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}
