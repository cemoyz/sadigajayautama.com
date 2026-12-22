import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
  return NextResponse.json({
    data: users.map((u) => ({ ...u, createdAt: u.createdAt.toISOString() })),
  });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const role = String(body.role || "ADMIN").toUpperCase();
    const isActive = body.isActive !== undefined ? Boolean(body.isActive) : true;

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Nama, email, dan password (minimal 6 karakter) wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword(password),
        role,
        isActive,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });
    return NextResponse.json(
      { data: { ...created, createdAt: created.createdAt.toISOString() } },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menambah user." },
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
    const email = String(body.email || "").trim().toLowerCase();
    const role = String(body.role || "ADMIN").toUpperCase();
    const isActive = body.isActive !== undefined ? Boolean(body.isActive) : true;
    const newPassword = String(body.password || "");

    if (!id || !name || !email) {
      return NextResponse.json(
        { error: "ID, nama, dan email wajib diisi." },
        { status: 400 }
      );
    }

    if (newPassword && newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password baru minimal 6 karakter." },
        { status: 400 }
      );
    }

    const updated = await prisma.user.update({
      where: { id },
      data: {
        name,
        email,
        role,
        isActive,
        ...(newPassword ? { password: hashPassword(newPassword) } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });
    return NextResponse.json({
      data: { ...updated, createdAt: updated.createdAt.toISOString() },
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal memperbarui user." },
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
  if (id === session.userId) {
    return NextResponse.json(
      { error: "Tidak dapat menghapus akun yang sedang login." },
      { status: 400 }
    );
  }

  try {
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal menghapus user." },
      { status: 400 }
    );
  }
}
