import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPosts } from "@/lib/data";
import { slugify } from "@/lib/utils";

export async function GET() {
  const data = await getPosts();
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
    const slug = slugify(body.slug || title);
    const category = String(body.category || "BLOG").toUpperCase();
    const content = String(body.content || "").trim();
    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: "Judul, slug, dan konten wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.post.create({
      data: {
        title,
        slug,
        category,
        content,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
        eventDate: body.eventDate ? new Date(String(body.eventDate)) : null,
      },
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menambah artikel." },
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
    const slug = slugify(body.slug || title);
    const category = String(body.category || "BLOG").toUpperCase();
    const content = String(body.content || "").trim();
    if (!id || !title || !slug || !content) {
      return NextResponse.json(
        { error: "ID, judul, slug, dan konten wajib diisi." },
        { status: 400 }
      );
    }

    const updated = await prisma.post.update({
      where: { id },
      data: {
        title,
        slug,
        category,
        content,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
        eventDate: body.eventDate ? new Date(String(body.eventDate)) : null,
      },
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal memperbarui artikel." },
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
    await prisma.post.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menghapus artikel." },
      { status: 400 }
    );
  }
}
