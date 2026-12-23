import { PrismaClient, ProductType } from "@prisma/client";
import { hashPassword } from "../src/lib/password";

const prisma = new PrismaClient();

export const siteConfigSeed = {
  id: 1,
  companyName: "CV. SADIGA JAYA UTAMA",
  logoUrl:
    "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/branding/logo-sadiga.png",
  waSoftware: "6281234567890",
  waHardware: "6281234567891",
  email: "info@sadigajayautama.com",
  address:
    "Jl. Raya Industri No. 88, Surabaya, Jawa Timur 60291, Indonesia",
};

const industriesSeed = [
  {
    name: "Retail & Minimarket",
    slug: "retail-minimarket",
    description:
      "Solusi kasir modern, manajemen stok real-time, barcode scanner, dan pelaporan laba rugi terintegrasi untuk toko retail hingga jaringan minimarket.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-1.png",
  },
  {
    name: "Food & Beverage (F&B)",
    slug: "food-beverage",
    description:
      "Ekosistem POS restoran, kitchen display system, printer thermal dapur, serta integrasi pemesanan meja dan inventaris bahan baku.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-2.png",
  },
  {
    name: "Manufaktur & Gudang",
    slug: "manufaktur-gudang",
    description:
      "Otomatisasi pelacakan aset, sistem manajemen gudang (WMS), barcode industrial, dan integrasi ERP untuk mempercepat alur distribusi.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-3.png",
  },
  {
    name: "Perkantoran & Enterprise",
    slug: "perkantoran-enterprise",
    description:
      "Sistem absensi biometrik, akses kontrol pintu, jaringan server, serta layanan konsultasi transformasi digital untuk produktivitas tim.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-4.png",
  },
];

const productsSeed: Array<{
  name: string;
  slug: string;
  type: ProductType;
  summary: string;
  description: string;
  imageUrl: string;
  brochureUrl: string | null;
  specs: Array<{ label: string; value: string }>;
  isFeatured: boolean;
  industrySlugs: string[];
  relatedSlugs: string[];
}> = [
  {
    name: "Sadiga POS Cloud Enterprise",
    slug: "sadiga-pos-cloud-enterprise",
    type: ProductType.SOFTWARE,
    summary:
      "Aplikasi kasir berbasis cloud untuk manajemen multi-cabang, stok real-time, dan laporan keuangan otomatis.",
    description:
      "Sadiga POS Cloud Enterprise dirancang untuk membantu pemilik usaha retail dan F&B mengelola transaksi kasir secara cepat, akurat, dan terpusat.\n\nDengan dukungan sinkronisasi offline-online, pemantauan stok lintas cabang, manajemen promo, serta integrasi akuntansi dasar, Anda dapat memantau performa bisnis kapan saja dari desktop maupun perangkat mobile.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-1.png",
    brochureUrl: null,
    specs: [
      { label: "Platform", value: "Web, Android, Windows" },
      { label: "Mode Operasi", value: "Online & Offline Sync" },
      { label: "Multi Cabang", value: "Ya, tanpa batas outlet" },
      { label: "Laporan", value: "Penjualan, Stok, Laba Rugi, Kas" },
      { label: "Lisensi", value: "Berlangganan Tahunan / Enterprise" },
    ],
    isFeatured: true,
    industrySlugs: ["retail-minimarket", "food-beverage"],
    relatedSlugs: [
      "thermal-printer-sju-80mm",
      "barcode-scanner-2d-pro",
      "layanan-implementasi-training",
    ],
  },
  {
    name: "Sadiga WMS & Inventory Pro",
    slug: "sadiga-wms-inventory-pro",
    type: ProductType.SOFTWARE,
    summary:
      "Sistem manajemen gudang pintar dengan pelacakan batch, stock opname cepat, dan integrasi barcode scanner.",
    description:
      "Sadiga WMS & Inventory Pro memudahkan kontrol arus barang masuk dan keluar di gudang maupun pabrik.\n\nDilengkapi fitur rack mapping, manajemen nomor lot/batch, peringatan stok minimum, serta laporan aging stock untuk menekan kerugian akibat salah catat atau barang kadaluarsa.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-3.png",
    brochureUrl: null,
    specs: [
      { label: "Arsitektur", value: "Cloud / On-Premise" },
      { label: "Pelacakan", value: "Barcode, QR Code, Serial & Batch" },
      { label: "Integrasi", value: "REST API & Export Excel/PDF" },
      { label: "Akses Pengguna", value: "Role-based Staff Gudang & Manager" },
    ],
    isFeatured: true,
    industrySlugs: ["manufaktur-gudang", "retail-minimarket"],
    relatedSlugs: ["barcode-scanner-2d-pro", "terminal-pos-all-in-one"],
  },
  {
    name: "Thermal Printer SJU-80mm Auto-Cutter",
    slug: "thermal-printer-sju-80mm",
    type: ProductType.HARDWARE,
    summary:
      "Printer struk thermal kecepatan tinggi 260 mm/s dengan auto-cutter tahan lama dan konektivitas USB + LAN.",
    description:
      "Thermal Printer SJU-80mm dirancang untuk kebutuhan operasional kasir dan dapur dengan volume cetak tinggi.\n\nMenghasilkan cetakan tajam tanpa tinta, hemat biaya operasional, serta kompatibel dengan berbagai sistem POS Windows, Android, dan Linux.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-2.png",
    brochureUrl: null,
    specs: [
      { label: "Lebar Kertas", value: "80 mm" },
      { label: "Kecepatan Cetak", value: "260 mm/detik" },
      { label: "Antarmuka", value: "USB, LAN (Ethernet), RJ11 Drawer" },
      { label: "Dimensi", value: "19.5 x 14.5 x 14.8 cm" },
      { label: "Garansi", value: "1 Tahun Resmi CV. SADIGA JAYA UTAMA" },
    ],
    isFeatured: true,
    industrySlugs: ["retail-minimarket", "food-beverage"],
    relatedSlugs: ["sadiga-pos-cloud-enterprise", "terminal-pos-all-in-one"],
  },
  {
    name: "Barcode Scanner 2D Omnidirectional Pro",
    slug: "barcode-scanner-2d-pro",
    type: ProductType.HARDWARE,
    summary:
      "Pemindai barcode 1D & 2D (QR Code) sensitivitas tinggi untuk kasir retail, apotek, dan gudang logistik.",
    description:
      "Barcode Scanner 2D Omnidirectional Pro mampu membaca label barcode yang tergores, buram, maupun kode QR langsung dari layar smartphone.\n\nPemasangan plug-and-play tanpa instalasi driver khusus menjadikan perangkat ini siap dipakai di meja kasir maupun meja packing gudang.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-5.png",
    brochureUrl: null,
    specs: [
      { label: "Tipe Sensor", value: "CMOS 2D Imaging" },
      { label: "Dukungan Kode", value: "1D, QR Code, DataMatrix, PDF417" },
      { label: "Koneksi", value: "USB Plug & Play" },
      { label: "Ketahanan Jatuh", value: "Hingga 1.5 meter ke beton" },
    ],
    isFeatured: true,
    industrySlugs: ["retail-minimarket", "manufaktur-gudang"],
    relatedSlugs: [
      "sadiga-pos-cloud-enterprise",
      "sadiga-wms-inventory-pro",
    ],
  },
  {
    name: "Terminal POS All-in-One Touch 15.6\"",
    slug: "terminal-pos-all-in-one",
    type: ProductType.HARDWARE,
    summary:
      "Komputer kasir layar sentuh kapasitif Full HD dengan bodi kokoh aluminium untuk operasional 24 jam.",
    description:
      "Terminal POS All-in-One Touch 15.6 inci memberikan pengalaman transaksi cepat dengan desain elegan yang menghemat ruang meja kasir.\n\nTersedia opsi customer display kedua, SSD NVMe berkecepatan tinggi, serta konektivitas lengkap untuk printer, laci uang, dan scanner.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-4.png",
    brochureUrl: null,
    specs: [
      { label: "Layar", value: "15.6\" Capacitive Touch Full HD" },
      { label: "Prosesor", value: "Intel Core i5 Generasi Terbaru" },
      { label: "Memori / Storage", value: "8 GB RAM / 256 GB SSD" },
      { label: "Sistem Operasi", value: "Windows 11 Pro Ready" },
      { label: "Port", value: "4x USB, 1x LAN, 1x HDMI, 1x COM" },
    ],
    isFeatured: true,
    industrySlugs: [
      "retail-minimarket",
      "food-beverage",
      "perkantoran-enterprise",
    ],
    relatedSlugs: [
      "sadiga-pos-cloud-enterprise",
      "thermal-printer-sju-80mm",
    ],
  },
  {
    name: "Layanan Implementasi, Training & Maintenance",
    slug: "layanan-implementasi-training",
    type: ProductType.SERVICE,
    summary:
      "Pendampingan setup sistem menyeluruh, pelatihan staf operasional, migrasi data, dan dukungan teknis berkala.",
    description:
      "CV. SADIGA JAYA UTAMA tidak hanya menyediakan software dan hardware terbaik, tetapi juga memastikan adopsi teknologi berjalan mulus di perusahaan Anda.\n\nTim engineer kami melayani instalasi on-site maupun remote, konfigurasi jaringan & perangkat kasir, pelatihan staf hingga mahir, serta kontrak pemeliharaan (SLA).",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-6.png",
    brochureUrl: null,
    specs: [
      { label: "Cakupan", value: "Instalasi, Migrasi Data, Training, Support" },
      { label: "Metode", value: "On-Site & Remote Assistance" },
      { label: "Jam Layanan", value: "Senin – Sabtu, 08:30 – 17:30 WIB" },
      { label: "SLA Respon", value: "< 2 Jam untuk prioritas kritis" },
    ],
    isFeatured: true,
    industrySlugs: [
      "retail-minimarket",
      "food-beverage",
      "manufaktur-gudang",
      "perkantoran-enterprise",
    ],
    relatedSlugs: [
      "sadiga-pos-cloud-enterprise",
      "sadiga-wms-inventory-pro",
    ],
  },
];

const postsSeed = [
  {
    title: "Tips Memilih Sistem POS & Hardware Kasir yang Tepat untuk UMKM Retail",
    slug: "tips-memilih-sistem-pos-hardware-retail",
    category: "BLOG",
    content:
      "Memilih sistem Point of Sale (POS) bukan hanya soal harga, tetapi bagaimana perangkat lunak dan keras dapat tumbuh bersama skala bisnis Anda.\n\nPastikan software mendukung manajemen stok real-time, pencatatan transaksi offline, serta mudah diintegrasikan dengan printer thermal 80mm dan barcode scanner 2D. Tim CV. SADIGA JAYA UTAMA siap membantu Anda melakukan audit kebutuhan sebelum implementasi.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/posts/post-1.png",
    eventDate: null,
  },
  {
    title: "CV. SADIGA JAYA UTAMA Hadir di Pameran Solusi Digital Industri 2026",
    slug: "pameran-solusi-digital-industri-2026",
    category: "EVENT",
    content:
      "Kunjungi booth CV. SADIGA JAYA UTAMA pada gelaran Pameran Solusi Digital Industri 2026 untuk mencoba langsung ekosistem Sadiga POS Cloud, Sadiga WMS, serta jajaran terminal kasir terbaru.\n\nTersedia sesi konsultasi gratis dan penawaran paket bundling software + hardware khusus selama acara berlangsung.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/posts/post-2.png",
    eventDate: new Date("2027-01-20T09:00:00.000Z"),
  },
  {
    title: "Peluncuran Modul Integrasi Multi-Gudang pada Sadiga WMS Pro",
    slug: "peluncuran-modul-multi-gudang-sadiga-wms",
    category: "NEWS",
    content:
      "Kami resmi menghadirkan pembaruan fitur multi-gudang pada platform Sadiga WMS & Inventory Pro.\n\nPelaku usaha manufaktur dan distributor kini dapat melakukan transfer stok antar lokasi dengan verifikasi barcode otomatis, dilengkapi dashboard analitik pergerakan barang secara real-time.",
    imageUrl: "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/posts/post-3.png",
    eventDate: null,
  },
];

async function main() {
  console.log("Seeding database CV. SADIGA JAYA UTAMA...");

  await prisma.setting.upsert({
    where: { id: 1 },
    update: siteConfigSeed,
    create: siteConfigSeed,
  });

  const adminEmail = "admin@sadigajayautama.com";
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: "Administrator Sadiga",
        email: adminEmail,
        password: hashPassword("admin12345"),
        role: "ADMIN",
        isActive: true,
      },
    });
    console.log("Created default admin user:", adminEmail);
  }

  const industryMap = new Map<string, string>();
  for (const ind of industriesSeed) {
    const record = await prisma.industry.upsert({
      where: { slug: ind.slug },
      update: {
        name: ind.name,
        description: ind.description,
        imageUrl: ind.imageUrl,
      },
      create: ind,
    });
    industryMap.set(ind.slug, record.id);
  }

  for (const prod of productsSeed) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        name: prod.name,
        type: prod.type,
        summary: prod.summary,
        description: prod.description,
        imageUrl: prod.imageUrl,
        brochureUrl: prod.brochureUrl,
        specs: prod.specs,
        isFeatured: prod.isFeatured,
        industries: {
          set: prod.industrySlugs
            .map((s) => industryMap.get(s))
            .filter((id): id is string => Boolean(id))
            .map((id) => ({ id })),
        },
      },
      create: {
        name: prod.name,
        slug: prod.slug,
        type: prod.type,
        summary: prod.summary,
        description: prod.description,
        imageUrl: prod.imageUrl,
        brochureUrl: prod.brochureUrl,
        specs: prod.specs,
        isFeatured: prod.isFeatured,
        industries: {
          connect: prod.industrySlugs
            .map((s) => industryMap.get(s))
            .filter((id): id is string => Boolean(id))
            .map((id) => ({ id })),
        },
      },
    });
  }

  // Connect cross-selling related products
  for (const prod of productsSeed) {
    if (prod.relatedSlugs.length > 0) {
      await prisma.product.update({
        where: { slug: prod.slug },
        data: {
          relatedTo: {
            set: prod.relatedSlugs.map((slug) => ({ slug })),
          },
        },
      });
    }
  }

  for (const post of postsSeed) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        category: post.category,
        content: post.content,
        imageUrl: post.imageUrl,
        eventDate: post.eventDate,
      },
      create: post,
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
