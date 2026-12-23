import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getIndustries, getSetting } from "@/lib/data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "CV. SADIGA JAYA UTAMA | Katalog Software, Hardware & Service",
    template: "%s | CV. SADIGA JAYA UTAMA",
  },
  description:
    "Katalog dinamis ekosistem Software, Hardware, dan Service dari CV. SADIGA JAYA UTAMA untuk solusi retail, F&B, manufaktur, dan perkantoran.",
  icons: {
    icon: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/branding/logo-sadiga.jpg",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ data: setting }, industries] = await Promise.all([
    getSetting(),
    getIndustries(),
  ]);

  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <ScrollProgress />
        <CustomCursor />
        <SiteHeader
          companyName={setting.companyName}
          logoUrl={setting.logoUrl}
          industries={industries.map((i) => ({ name: i.name, slug: i.slug }))}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter setting={setting} industries={industries} />
        <FloatingWhatsApp
          phone={setting.waSoftware}
          companyName={setting.companyName}
        />
      </body>
    </html>
  );
}
