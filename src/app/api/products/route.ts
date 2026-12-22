import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getProducts } from "@/lib/data";
import { normalizeSpecs, slugify } from "@/lib/utils";
import { Prisma, ProductType } from "@prisma/client";

function parseType(val: unknown): ProductType {
  const upper = String(val || "SOFTWARE").toUpperCase();
  if (upper === "HARDWARE") return ProductType.HARDWARE;
  if (upper === "SERVICE") return ProductType.SERVICE;
  return ProductType.SOFTWARE;
}

export async function GET() {
  const data = await getProducts();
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
    const summary = String(body.summary || "").trim();
    const description = String(body.description || summary).trim();
    if (!name || !slug || !summary) {
      return NextResponse.json(
        { error: "Nama, slug, dan ringkasan produk wajib diisi." },
        { status: 400 }
      );
    }

    const industryIds: string[] = Array.isArray(body.industryIds)
      ? body.industryIds.map(String)
      : [];
    const relatedIds: string[] = Array.isArray(body.relatedIds)
      ? body.relatedIds.map(String)
      : [];

    const created = await prisma.product.create({
      data: {
        name,
        slug,
        type: parseType(body.type),
        summary,
        description,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
        brochureUrl: body.brochureUrl ? String(body.brochureUrl).trim() : null,
        specs: normalizeSpecs(body.specs) as unknown as Prisma.InputJsonValue,
        isFeatured: Boolean(body.isFeatured),
        industries: { connect: industryIds.map((id) => ({ id })) },
        relatedTo: { connect: relatedIds.map((id) => ({ id })) },
      },
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menambah produk." },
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
    const summary = String(body.summary || "").trim();
    const description = String(body.description || summary).trim();
    if (!id || !name || !slug || !summary) {
      return NextResponse.json(
        { error: "ID, nama, slug, dan ringkasan wajib diisi." },
        { status: 400 }
      );
    }

    const industryIds: string[] = Array.isArray(body.industryIds)
      ? body.industryIds.map(String)
      : [];
    const relatedIds: string[] = Array.isArray(body.relatedIds)
      ? body.relatedIds.map(String).filter((rid: string) => rid !== id)
      : [];

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        slug,
        type: parseType(body.type),
        summary,
        description,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
        brochureUrl: body.brochureUrl ? String(body.brochureUrl).trim() : null,
        specs: normalizeSpecs(body.specs) as unknown as Prisma.InputJsonValue,
        isFeatured: Boolean(body.isFeatured),
        industries: { set: industryIds.map((iid) => ({ id: iid })) },
        relatedTo: { set: relatedIds.map((rid) => ({ id: rid })) },
      },
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal memperbarui produk." },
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
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menghapus produk." },
      { status: 400 }
    );
  }
}
