# Website Katalog & Pengelolaan Produk Dinamis – CV. SADIGA JAYA UTAMA

Dibangun menggunakan **Next.js (App Router)**, **Prisma ORM**, dan **Supabase** (PostgreSQL, Storage, Auth) sesuai dokumen BRD Final v3.0.

## Fitur Utama
- **Beranda (`/`)**: Hero korporat `#0A3673`, 3 pilar solusi, Ekosistem Industri, Produk Unggulan (`isFeatured`), Info/Event terbaru, dan CTA WhatsApp.
- **Katalog Produk (`/produk`)**: Filter dinamis berdasarkan tipe (`ALL`, `SOFTWARE`, `HARDWARE`, `SERVICE`), industri, dan pencarian.
- **Detail Produk (`/produk/[slug]`)**: Deskripsi lengkap, tabel spesifikasi teknis (`specs` JSON), tombol unduh brosur PDF, tombol WhatsApp otomatis (`waHardware` untuk Hardware, `waSoftware` untuk Software/Service), dan **Produk Terkait** (*cross-selling*).
- **Halaman Industri (`/industri/[slug]`)**: Narasi solusi per sektor dan produk terhubung.
- **Info & Event (`/info`, `/info/[slug]`)**: Artikel `BLOG`, `NEWS`, dan `EVENT`.
- **Kontak (`/kontak`)**: Alamat, email, dan tombol WhatsApp dinamis dari database (`Setting`).
- **Admin Panel (`/login` & `/admin`)**: Login 1 akun admin (Supabase Auth), CRUD Produk (spesifikasi dinamis, upload gambar/PDF ke bucket `catalog`, relasi Industri & Produk Terkait), CRUD Industri, CRUD Info/Post, dan Pengaturan Global.

## Setup Lokal & Koneksi Supabase
1. Salin `.env.example` menjadi `.env` lalu isi kredensial Supabase Anda (`DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
2. Pastikan bucket publik bernama `catalog` sudah dibuat di Supabase Storage.
3. Buat 1 akun Admin di Supabase Auth (Email & Password).
4. Jalankan perintah berikut:
   ```bash
   npm install
   npm run prisma:generate
   npm run prisma:push
   npm run prisma:seed
   npm run dev
   ```

> **Catatan Mode Fallback:** Jika `DATABASE_URL` / kredensial Supabase belum diisi, website publik tetap dapat berjalan dan di-*build* menggunakan data awal lokal (`src/lib/fallback-data.ts`).
