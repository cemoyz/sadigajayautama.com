import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getIndustries } from "@/lib/data";
import { slugify } from "@/lib/utils";

export async function GET() {
  const data = await getIndustries();
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const slug = slugify(body.slug || name);
    if (!name || !slug) {
      return NextResponse.json(
        { error: "Nama industri wajib diisi." },
        { status: 400 }
      );
    }
    const created = await prisma.industry.create({
      data: {
        name,
        slug,
        description: body.description ? String(body.description).trim() : null,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
      },
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menambah industri." },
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
    const name = String(body.name || "").trim();
    const slug = slugify(body.slug || name);
    if (!id || !name || !slug) {
      return NextResponse.json(
        { error: "ID, nama, dan slug wajib diisi." },
        { status: 400 }
      );
    }
    const updated = await prisma.industry.update({
      where: { id },
      data: {
        name,
        slug,
        description: body.description ? String(body.description).trim() : null,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
      },
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal memperbarui industri." },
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
    await prisma.industry.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menghapus industri." },
      { status: 400 }
    );
  }
}
