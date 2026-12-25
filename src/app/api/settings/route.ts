import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getSetting } from "@/lib/data";
import { sanitizePhone } from "@/lib/utils";

export async function GET() {
  const result = await getSetting();
  return NextResponse.json(result);
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const companyName = String(body.companyName || "CV. SADIGA JAYA UTAMA").trim();
    const logoUrl = String(
      body.logoUrl ||
      "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/branding/logo-sadiga.png"
    ).trim();
    const waSoftware = sanitizePhone(String(body.waSoftware || ""));
    const waHardware = sanitizePhone(String(body.waHardware || ""));
    const email = String(body.email || "").trim();
    const address = String(body.address || "").trim();
    const legalTitle = String(body.legalTitle || "Legalitas Perusahaan").trim();
    const legalSubtitle = String(
      body.legalSubtitle ||
        "Transparansi dokumen resmi untuk kebutuhan verifikasi vendor, administrasi pengadaan sekolah, instansi, dan kemitraan bisnis."
    ).trim();
    const legalAhuNo = String(body.legalAhuNo || "").trim();
    const legalAktaNo = String(body.legalAktaNo || "").trim();
    const legalNotary = String(body.legalNotary || "").trim();

    if (!waSoftware || !waHardware || !email || !address) {
      return NextResponse.json(
        { error: "Semua field pengaturan wajib diisi." },
        { status: 400 }
      );
    }

    const updated = await prisma.setting.upsert({
      where: { id: 1 },
      update: {
        companyName,
        logoUrl,
        waSoftware,
        waHardware,
        email,
        address,
        legalTitle,
        legalSubtitle,
        legalAhuNo,
        legalAktaNo,
        legalNotary,
      },
      create: {
        id: 1,
        companyName,
        logoUrl,
        waSoftware,
        waHardware,
        email,
        address,
        legalTitle,
        legalSubtitle,
        legalAhuNo,
        legalAktaNo,
        legalNotary,
      },
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menyimpan pengaturan." },
      { status: 400 }
    );
  }
}
