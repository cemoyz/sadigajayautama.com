import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLegalDocuments } from "@/lib/data";

export async function GET() {
  const data = await getLegalDocuments(false);
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const subtitle = String(body.subtitle || "").trim();
    const badge = String(body.badge || "Dokumen Resmi").trim();
    const issuedDate = String(body.issuedDate || "").trim();
    const description = String(body.description || "").trim();
    const fileUrl = String(body.fileUrl || "").trim();

    if (!title || !fileUrl) {
      return NextResponse.json(
        { error: "Judul dan URL file PDF wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.legalDocument.create({
      data: {
        code: String(body.code || "01").trim(),
        badge,
        title,
        subtitle,
        issuedDate,
        notary: body.notary ? String(body.notary).trim() : null,
        pages: body.pages ? String(body.pages).trim() : null,
        size: body.size ? String(body.size).trim() : null,
        description,
        fileUrl,
        filename: body.filename ? String(body.filename).trim() : null,
        sortOrder: Number.isFinite(Number(body.sortOrder))
          ? Number(body.sortOrder)
          : 0,
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      },
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menambah dokumen legalitas." },
      { status: 400 }
    );
  }
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "");
    const title = String(body.title || "").trim();
    const fileUrl = String(body.fileUrl || "").trim();

    if (!id || !title || !fileUrl) {
      return NextResponse.json(
        { error: "ID, judul, dan URL file PDF wajib diisi." },
        { status: 400 }
      );
    }

    const updated = await prisma.legalDocument.update({
      where: { id },
      data: {
        code: String(body.code || "01").trim(),
        badge: String(body.badge || "Dokumen Resmi").trim(),
        title,
        subtitle: String(body.subtitle || "").trim(),
        issuedDate: String(body.issuedDate || "").trim(),
        notary: body.notary ? String(body.notary).trim() : null,
        pages: body.pages ? String(body.pages).trim() : null,
        size: body.size ? String(body.size).trim() : null,
        description: String(body.description || "").trim(),
        fileUrl,
        filename: body.filename ? String(body.filename).trim() : null,
        sortOrder: Number.isFinite(Number(body.sortOrder))
          ? Number(body.sortOrder)
          : 0,
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      },
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal memperbarui dokumen legalitas." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID wajib diisi." }, { status: 400 });
  }

  try {
    await prisma.legalDocument.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menghapus dokumen legalitas." },
      { status: 400 }
    );
  }
}
