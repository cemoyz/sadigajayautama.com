# Business Requirements Document (BRD) – FINAL

## Website Katalog & Pengelolaan Produk Dinamis – CV. SADIGA JAYA UTAMA

| Informasi Dokumen | Detail |
| :--- | :--- |
| **Nama Proyek** | Website Katalog & Pengelolaan Produk Dinamis |
| **Pemilik Proyek** | **CV. SADIGA JAYA UTAMA** |
| **Versi Dokumen** | **3.0 (Final – Ready to Build)** |
| **Tanggal** | 23 Desember 2026 |
| **Referensi Arsitektur** | `https://interactive.co.id/` (Ekosistem Software, Hardware, Service & Industri) |
| **Template Frontend** | **Moonex – Portfolio & Agency Next.js Template** |
| **Tech Stack** | **Next.js (App Router) + Prisma ORM + Supabase (PostgreSQL, Storage, Auth)** |
| **Model Akses** | Publik (tanpa login) & **1 Role Admin Tunggal** |
| **Target Eksekusi** | **1 Hari (Sprint Vibe Coding)** |

---

## 1. Identitas Brand & Visual Token

Seluruh elemen antarmuka pada template **Moonex Next.js** harus disesuaikan dengan identitas visual **CV. SADIGA JAYA UTAMA**:

* **Nama Resmi:** CV. SADIGA JAYA UTAMA
* **Aset Logo:** `public/images/logo-sadiga.jpg` *(disarankan dikonversi ke `.png`/`.webp` transparan agar fleksibel di header dan footer)*
* **Palet Warna:**
  * **Primary Color:** `#0A3673` (Biru Tua Korporat – dari ikon burung & tipografi logo)
  * **Secondary / Accent:** `#1D5CA8` (Biru Aksen – untuk tombol hover, badge kategori, dan link aktif)
  * **Surface / Background Terang:** `#FFFFFF` dan `#F4F6F9` (diutamakan untuk *Navbar* dan *Footer* agar logo biru tua tetap memiliki kontras tinggi)
  * **Text Primary:** `#0F172A` | **Text Secondary:** `#475569`

---

## 2. Tujuan Bisnis

1. **Sentralisasi Katalog Ekosistem:** Menampilkan seluruh portofolio **Software**, **Hardware**, dan **Service** milik CV. SADIGA JAYA UTAMA dalam satu platform terpadu.
2. **Navigasi Berbasis Solusi Industri:** Memudahkan calon pelanggan menemukan kombinasi produk yang tepat sesuai sektor bisnis mereka.
3. **Pengelolaan Mandiri & Cepat:** Seluruh produk, kategori industri, relasi *cross-selling*, artikel/event, dan pengaturan kontak dikelola langsung oleh **1 akun Admin** melalui `/admin` tanpa perlu mengubah kode.
4. **Konversi Langsung ke WhatsApp:** Mengarahkan setiap prospek dari halaman produk langsung ke nomor WhatsApp sales terkait dengan *pre-filled message* otomatis.

---

## 3. Ruang Lingkup Proyek (Scope)

### A. In-Scope (MVP 1 Hari)

* **Frontend Publik (Template Moonex Next.js):**
  * **Beranda (`/`):** Hero highlight, daftar Ekosistem Industri, dan grid Produk Unggulan (`isFeatured: true`).
  * **Katalog Produk (`/produk`):** Filter dinamis berdasarkan Tipe (`SOFTWARE`, `HARDWARE`, `SERVICE`) dan Industri.
  * **Detail Produk (`/produk/[slug]`):** Deskripsi lengkap, galeri gambar, tabel spesifikasi teknis (`specs` JSON), tombol unduh brosur PDF, dan blok **"Produk Terkait"** (*cross-selling* otomatis).
  * **Halaman Industri (`/industri/[slug]`):** Narasi solusi per sektor dan daftar produk yang terhubung dengan industri tersebut.
  * **Info / Blog & Event (`/info` & `/info/[slug]`):** Daftar dan detail artikel berita/blog/event.
  * **Kontak (`/kontak`):** Alamat perusahaan, email, dan tombol WhatsApp dinamis dari database (`Setting`).
  * **Floating WhatsApp Button:** Tersedia di seluruh halaman publik untuk konsultasi cepat.
* **Admin Panel (`/admin` – 1 Role Admin):**
  * Autentikasi menggunakan **Supabase Auth** (login email & password untuk 1 akun Admin).
  * **CRUD Industri:** Nama, slug, deskripsi, gambar/ikon.
  * **CRUD Produk:** Tipe, nama, slug, ringkasan, deskripsi, upload gambar & brosur PDF ke **Supabase Storage**, spesifikasi teknis *key-value* dinamis, status `isFeatured`.
  * **Relasi Ekosistem:** Checkbox/multi-select untuk menghubungkan **Produk ↔ Industri** dan **Produk ↔ Produk Terkait**.
  * **CRUD Info/Post:** Artikel blog, berita, atau jadwal event.
  * **Pengaturan Global (`Setting`):** Nama perusahaan, logo URL, nomor WhatsApp Software & Hardware, email, dan alamat.

### B. Out-of-Scope

* Multi-role / RBAC kompleks (cukup 1 Admin).
* Multi-bahasa (ID/EN) – rilis awal menggunakan Bahasa Indonesia.
* Fitur *e-commerce* (keranjang belanja, checkout, *payment gateway*).
* Chatbot AI kompleks (digantikan *floating button* WhatsApp).

---

## 4. Arsitektur Data (`prisma/schema.prisma`)

Database menggunakan **Supabase PostgreSQL** yang diakses melalui **Prisma ORM**. Seluruh aset media (gambar produk, ikon industri, brosur PDF) disimpan di **Supabase Storage** pada bucket publik bernama `catalog`.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

enum ProductType {
  SOFTWARE
  HARDWARE
  SERVICE
}

model Industry {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String?
  imageUrl    String?
  products    Product[] @relation("ProductIndustries")
  createdAt   DateTime  @default(now())
}

model Product {
  id          String      @id @default(cuid())
  name        String
  slug        String      @unique
  type        ProductType
  summary     String
  description String      @db.Text
  imageUrl    String?
  brochureUrl String?
  specs       Json?       // Contoh: [{ "label": "Dimensi", "value": "20x15 cm" }]
  isFeatured  Boolean     @default(false)

  industries  Industry[]  @relation("ProductIndustries")
  relatedTo   Product[]   @relation("ProductRelations")
  relatedFrom Product[]   @relation("ProductRelations")

  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

model Post {
  id        String    @id @default(cuid())
  title     String
  slug      String    @unique
  category  String    // "BLOG" | "EVENT" | "NEWS"
  content   String    @db.Text
  imageUrl  String?
  eventDate DateTime?
  createdAt DateTime  @default(now())
}

model Setting {
  id          Int    @id @default(1)
  companyName String @default("CV. SADIGA JAYA UTAMA")
  logoUrl     String @default("/images/logo-sadiga.jpg")
  waSoftware  String // Format: 628xxxxxxxxxx
  waHardware  String // Format: 628xxxxxxxxxx
  email       String @default("info@sadigajayautama.co.id")
  address     String
}
```

### Data Awal (`prisma/seed.ts`)

```ts
export const siteConfigSeed = {
  id: 1,
  companyName: "CV. SADIGA JAYA UTAMA",
  logoUrl: "/images/logo-sadiga.jpg",
  waSoftware: "628XXXXXXXXXX",
  waHardware: "628XXXXXXXXXX",
  email: "info@sadigajayautama.co.id",
  address: "Alamat kantor CV. SADIGA JAYA UTAMA",
};
```

---

## 5. Pemetaan Template Moonex Next.js

| Komponen Bawaan Moonex | Implementasi di Website | Sumber Data |
| :--- | :--- | :--- |
| **Header / Navbar** | Logo CV. SADIGA JAYA UTAMA + menu `Beranda`, `Produk`, `Industri` (dropdown), `Info`, `Kontak` | `Setting` & `Industry.findMany()` |
| **Home Demo** | Hero Highlight + Grid Ekosistem Industri + Grid Produk Unggulan | `Product` (`isFeatured: true`) & `Industry` |
| **`Portfolio Grid`** | Halaman `/produk` dengan filter tab `ALL`, `SOFTWARE`, `HARDWARE`, `SERVICE` | `Product.findMany()` |
| **`Project Showcase`** | Halaman `/produk/[slug]` (+ tabel spesifikasi JSON, tombol unduh PDF, & *Produk Terkait*) | `Product.findUnique()` + `relatedTo` |
| **`Blog Grid` & `Details`** | Halaman `/info` dan `/info/[slug]` | `Post.findMany()` |
| **`Contact` & `Footer`** | Informasi perusahaan, alamat, email, dan tombol WhatsApp | `Setting.findUnique()` |

---

## 6. Format Konversi WhatsApp Dinamis

Setiap tombol **"Diskusi Sekarang"** pada halaman detail produk harus membentuk URL WhatsApp otomatis:

* Jika `product.type === "HARDWARE"`, gunakan `setting.waHardware`.
* Jika `product.type === "SOFTWARE"` atau `"SERVICE"`, gunakan `setting.waSoftware`.
* **Template Pesan:**

  > *"Halo tim CV. SADIGA JAYA UTAMA, saya tertarik dengan produk **\[Nama Produk\]** dan ingin berdiskusi lebih lanjut."*

---

## 7. Jadwal Eksekusi 1 Hari (Sprint Vibe Coding)

| Blok Waktu | Fokus Pekerjaan | Output |
| :--- | :--- | :--- |
| **Jam 1 – 2** | Setup Supabase (Database + Bucket `catalog` + 1 akun Admin), konfigurasi Prisma, `db push`, dan jalankan `seed.ts`. | Database live dengan data awal **CV. SADIGA JAYA UTAMA**. |
| **Jam 3 – 4** | Bangun `/login` (Supabase Auth) & `/admin` (CRUD Produk, Industri, Relasi, Upload file ke Storage, Settings). | Admin panel fungsional penuh. |
| **Jam 5 – 6** | Integrasikan tema warna `#0A3673`, logo, dan hubungkan komponen Moonex (`Home`, `Portfolio Grid`, `Project Showcase`) ke Prisma Server Components. | Website publik 100% dinamis. |
| **Jam 7** | Pasang tombol WhatsApp dinamis, *floating button*, halaman `/info`, dan `/kontak`. | Alur navigasi & konversi selesai. |
| **Jam 8** | Uji responsivitas Desktop/Mobile, `npm run build`, dan deploy ke Vercel. | Website **live** di production. |

---

## 8. Kriteria Penerimaan (Acceptance Criteria)

* \[ \] Logo dan identitas **CV. SADIGA JAYA UTAMA** tampil tajam di Header, Footer, Login Admin, dan Metadata SEO.
* \[ \] Admin tunggal dapat login di `/admin` dan mengelola Produk, Industri, Info/Post, serta Pengaturan Global.
* \[ \] Upload gambar produk dan file brosur PDF ke Supabase Storage berhasil tampil dan dapat diunduh di halaman publik.
* \[ \] Filter produk per tipe dan per industri berjalan tanpa error.
* \[ \] Halaman detail produk otomatis menampilkan spesifikasi teknis dan daftar **Produk Terkait**.
* \[ \] Tombol WhatsApp mengarah ke nomor yang sesuai dengan pesan otomatis berisi nama produk dan nama **CV. SADIGA JAYA UTAMA**.