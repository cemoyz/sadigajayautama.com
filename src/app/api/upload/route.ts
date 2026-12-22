import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  createSupabaseStorageAdminClient,
  isSupabaseConfigured,
  SUPABASE_BUCKET,
} from "@/lib/supabase-server";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseConfigured) {
    return NextResponse.json(
      {
        error:
          "Supabase Storage belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL & KEY di .env, atau tempel URL gambar/PDF secara langsung.",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "media").replace(
      /[^a-zA-Z0-9_-]/g,
      ""
    );

    if (!file) {
      return NextResponse.json(
        { error: "File tidak ditemukan." },
        { status: 400 }
      );
    }

    const client = createSupabaseStorageAdminClient();
    if (!client) {
      return NextResponse.json(
        { error: "Supabase client gagal diinisialisasi." },
        { status: 500 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;
    const bytes = await file.arrayBuffer();

    const { error } = await client.storage
      .from(SUPABASE_BUCKET)
      .upload(fileName, bytes, {
        contentType: file.type || "application/octet-stream",
        upsert: false,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const {
      data: { publicUrl },
    } = client.storage.from(SUPABASE_BUCKET).getPublicUrl(fileName);

    return NextResponse.json({ url: publicUrl });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Gagal mengunggah file." },
      { status: 500 }
    );
  }
}
