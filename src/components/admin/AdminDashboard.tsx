"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  Layers,
  Newspaper,
  Settings,
  Users,
  ShieldCheck,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  Upload,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Search,
  RotateCcw,
} from "lucide-react";
import {
  IndustryDTO,
  LegalDocumentDTO,
  PostDTO,
  ProductDTO,
  ProductSpec,
  ProductType,
  SettingDTO,
  UserDTO,
} from "@/lib/types";
import { PRODUCT_TYPE_LABELS, slugify } from "@/lib/utils";

type TabKey = "products" | "industries" | "posts" | "legal" | "users" | "settings";

interface AdminDashboardProps {
  adminEmail: string;
  currentUserId: string;
  initialSetting: SettingDTO;
  initialIndustries: IndustryDTO[];
  initialProducts: ProductDTO[];
  initialPosts: PostDTO[];
  initialLegalDocs: LegalDocumentDTO[];
  initialUsers: UserDTO[];
}

export function AdminDashboard({
  adminEmail,
  currentUserId,
  initialSetting,
  initialIndustries,
  initialProducts,
  initialPosts,
  initialLegalDocs,
  initialUsers,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("products");
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [industries, setIndustries] =
    useState<IndustryDTO[]>(initialIndustries);
  const [posts, setPosts] = useState<PostDTO[]>(initialPosts);
  const [legalDocs, setLegalDocs] = useState<LegalDocumentDTO[]>(initialLegalDocs);
  const [users, setUsers] = useState<UserDTO[]>(initialUsers);
  const [setting, setSetting] = useState<SettingDTO>(initialSetting);
  const [toast, setToast] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const notify = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const uploadFile = async (
    file: File,
    folder: string
  ): Promise<string | null> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || "Upload gagal.");
      return null;
    }
    notify("ok", "File berhasil diunggah ke Supabase Storage.");
    return data.url as string;
  };

  // --- Product Form State ---
  const emptyProduct = {
    id: "",
    name: "",
    slug: "",
    type: "HARDWARE" as ProductType,
    summary: "",
    description: "",
    imageUrl: "",
    brochureUrl: "",
    isFeatured: false,
    industryIds: [] as string[],
    relatedIds: [] as string[],
    specs: [{ label: "", value: "" }] as ProductSpec[],
  };
  const [prodForm, setProdForm] = useState(emptyProduct);

  // --- Product Filter State ---
  const [prodSearch, setProdSearch] = useState("");
  const [prodTypeFilter, setProdTypeFilter] = useState<"ALL" | ProductType>("ALL");
  const [prodIndustryFilter, setProdIndustryFilter] = useState("ALL");
  const [prodFeaturedFilter, setProdFeaturedFilter] = useState<
    "ALL" | "FEATURED" | "REGULAR"
  >("ALL");

  const filteredProducts = products.filter((p) => {
    if (prodTypeFilter !== "ALL" && p.type !== prodTypeFilter) return false;
    if (
      prodIndustryFilter !== "ALL" &&
      !p.industries.some((i) => i.id === prodIndustryFilter)
    ) {
      return false;
    }
    if (prodFeaturedFilter === "FEATURED" && !p.isFeatured) return false;
    if (prodFeaturedFilter === "REGULAR" && p.isFeatured) return false;
    if (prodSearch.trim()) {
      const q = prodSearch.trim().toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const hasProdFilter =
    prodSearch.trim() !== "" ||
    prodTypeFilter !== "ALL" ||
    prodIndustryFilter !== "ALL" ||
    prodFeaturedFilter !== "ALL";

  const resetProdFilters = () => {
    setProdSearch("");
    setProdTypeFilter("ALL");
    setProdIndustryFilter("ALL");
    setProdFeaturedFilter("ALL");
  };

  const editProduct = (p: ProductDTO) => {
    setProdForm({
      id: p.id,
      name: p.name,
      slug: p.slug,
      type: p.type,
      summary: p.summary,
      description: p.description,
      imageUrl: p.imageUrl || "",
      brochureUrl: p.brochureUrl || "",
      isFeatured: p.isFeatured,
      industryIds: p.industries.map((i) => i.id),
      relatedIds: (p.relatedTo || []).map((r) => r.id),
      specs:
        p.specs.length > 0 ? p.specs : [{ label: "", value: "" }],
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...prodForm,
      slug: prodForm.slug || slugify(prodForm.name),
      specs: prodForm.specs.filter((s) => s.label.trim() !== ""),
    };
    const res = await fetch("/api/products", {
      method: prodForm.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menyimpan produk.");
    const listRes = await fetch("/api/products");
    const listJson = await listRes.json();
    setProducts(listJson.data || []);
    setProdForm(emptyProduct);
    notify("ok", "Produk berhasil disimpan.");
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Hapus produk ini?")) return;
    const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menghapus produk.");
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify("ok", "Produk berhasil dihapus.");
  };

  // --- Industry Form State ---
  const emptyIndustry = {
    id: "",
    name: "",
    slug: "",
    description: "",
    imageUrl: "",
  };
  const [indForm, setIndForm] = useState(emptyIndustry);

  const saveIndustry = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/industries", {
      method: indForm.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...indForm,
        slug: indForm.slug || slugify(indForm.name),
      }),
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menyimpan industri.");
    const listRes = await fetch("/api/industries");
    const listJson = await listRes.json();
    setIndustries(listJson.data || []);
    setIndForm(emptyIndustry);
    notify("ok", "Industri berhasil disimpan.");
  };

  const deleteIndustry = async (id: string) => {
    if (!confirm("Hapus industri ini?")) return;
    const res = await fetch(`/api/industries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menghapus industri.");
    setIndustries((prev) => prev.filter((i) => i.id !== id));
    notify("ok", "Industri berhasil dihapus.");
  };

  // --- Post Form State ---
  const emptyPost = {
    id: "",
    title: "",
    slug: "",
    category: "BLOG",
    content: "",
    imageUrl: "",
    eventDate: "",
  };
  const [postForm, setPostForm] = useState(emptyPost);

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/posts", {
      method: postForm.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...postForm,
        slug: postForm.slug || slugify(postForm.title),
        eventDate: postForm.eventDate || null,
      }),
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menyimpan artikel.");
    const listRes = await fetch("/api/posts");
    const listJson = await listRes.json();
    setPosts(listJson.data || []);
    setPostForm(emptyPost);
    notify("ok", "Artikel berhasil disimpan.");
  };

  const deletePost = async (id: string) => {
    if (!confirm("Hapus artikel ini?")) return;
    const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menghapus artikel.");
    setPosts((prev) => prev.filter((p) => p.id !== id));
    notify("ok", "Artikel berhasil dihapus.");
  };

  // --- Legal Document Form State ---
  const emptyLegal = {
    id: "",
    code: "01",
    badge: "Dokumen Resmi",
    title: "",
    subtitle: "",
    issuedDate: "",
    notary: "",
    pages: "",
    size: "",
    description: "",
    fileUrl: "",
    filename: "",
    sortOrder: 0,
    isActive: true,
  };
  const [legalForm, setLegalForm] = useState(emptyLegal);

  const saveLegalDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/legal", {
      method: legalForm.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(legalForm),
    });
    const json = await res.json();
    if (!res.ok)
      return notify("err", json.error || "Gagal menyimpan dokumen legalitas.");
    const listRes = await fetch("/api/legal");
    const listJson = await listRes.json();
    setLegalDocs(listJson.data || []);
    setLegalForm(emptyLegal);
    notify("ok", "Dokumen legalitas berhasil disimpan.");
  };

  const deleteLegalDoc = async (id: string) => {
    if (!confirm("Hapus dokumen legalitas ini?")) return;
    const res = await fetch(`/api/legal?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok)
      return notify("err", json.error || "Gagal menghapus dokumen legalitas.");
    setLegalDocs((prev) => prev.filter((d) => d.id !== id));
    notify("ok", "Dokumen legalitas berhasil dihapus.");
  };

  // --- User Form State ---
  const emptyUser = {
    id: "",
    name: "",
    email: "",
    password: "",
    role: "ADMIN",
    isActive: true,
  };
  const [userForm, setUserForm] = useState(emptyUser);

  const saveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/users", {
      method: userForm.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userForm),
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menyimpan user.");
    const listRes = await fetch("/api/users");
    const listJson = await listRes.json();
    setUsers(listJson.data || []);
    setUserForm(emptyUser);
    notify("ok", "Akun user berhasil disimpan.");
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Hapus akun user ini?")) return;
    const res = await fetch(`/api/users?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) return notify("err", json.error || "Gagal menghapus user.");
    setUsers((prev) => prev.filter((u) => u.id !== id));
    notify("ok", "Akun user berhasil dihapus.");
  };

  // --- Setting Save ---
  const saveSetting = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(setting),
    });
    const json = await res.json();
    if (!res.ok)
      return notify("err", json.error || "Gagal menyimpan pengaturan.");
    setSetting(json.data);
    notify("ok", "Pengaturan global berhasil diperbarui.");
  };

  const toggleId = (list: string[], id: string) =>
    list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

  return (
    <div className="min-h-screen bg-surface-muted">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={setting.logoUrl}
              alt={setting.companyName}
              className="logo-blend h-10 w-10 rounded-lg object-contain"
            />
            <div>
              <p className="text-sm font-extrabold text-brand-primary">
                Admin Panel • {setting.companyName}
              </p>
              <p className="text-[11px] text-ink-secondary">{adminEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-ink-primary hover:bg-surface-muted"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Lihat Situs
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-ink-primary hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Toast */}
        {toast && (
          <div
            className={`mb-6 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${
              toast.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {toast.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertTriangle className="h-4 w-4" />
            )}
            {toast.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { key: "products" as TabKey, label: `Produk (${products.length})`, icon: Package },
            { key: "industries" as TabKey, label: `Industri (${industries.length})`, icon: Layers },
            { key: "posts" as TabKey, label: `Info / Post (${posts.length})`, icon: Newspaper },
            { key: "legal" as TabKey, label: `Legalitas (${legalDocs.length})`, icon: ShieldCheck },
            { key: "users" as TabKey, label: `Users (${users.length})`, icon: Users },
            { key: "settings" as TabKey, label: "Pengaturan", icon: Settings },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                tab === key
                  ? "bg-brand-primary text-white shadow-sm"
                  : "border border-slate-200 bg-white text-ink-secondary hover:text-brand-primary"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={saveProduct}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-brand-primary">
                  {prodForm.id ? "Edit Produk" : "Tambah Produk"}
                </h2>
                {prodForm.id && (
                  <button
                    type="button"
                    onClick={() => setProdForm(emptyProduct)}
                    className="text-xs font-semibold text-ink-secondary hover:text-brand-primary"
                  >
                    Batal Edit
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Nama Produk
                  </label>
                  <input
                    required
                    value={prodForm.name}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        name: e.target.value,
                        slug: prodForm.id
                          ? prodForm.slug
                          : slugify(e.target.value),
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Slug
                  </label>
                  <input
                    required
                    value={prodForm.slug}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, slug: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Tipe
                  </label>
                  <select
                    value={prodForm.type}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        type: e.target.value as ProductType,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                  >
                    <option value="SOFTWARE">Elektronik &amp; IT</option>
                    <option value="HARDWARE">Mebeler / Perangkat</option>
                    <option value="SERVICE">Layanan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Ringkasan Singkat
                </label>
                <input
                  required
                  value={prodForm.summary}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, summary: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Deskripsi Lengkap
                </label>
                <textarea
                  rows={4}
                  required
                  value={prodForm.description}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                />
              </div>

              {/* Image URL + Upload */}
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Gambar Produk (URL atau Upload Supabase)
                </label>
                <div className="flex gap-2">
                  <input
                    value={prodForm.imageUrl}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, imageUrl: e.target.value })
                    }
                    placeholder="https://... atau /assets/..."
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-surface-muted px-3 py-2 text-xs font-semibold hover:bg-brand-light">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadFile(f, "products");
                        if (url) setProdForm({ ...prodForm, imageUrl: url });
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Brochure PDF */}
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Brosur PDF (Opsional)
                </label>
                <div className="flex gap-2">
                  <input
                    value={prodForm.brochureUrl}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, brochureUrl: e.target.value })
                    }
                    placeholder="https://.../brosur.pdf"
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-accent"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-surface-muted px-3 py-2 text-xs font-semibold hover:bg-brand-light">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadFile(f, "brochures");
                        if (url)
                          setProdForm({ ...prodForm, brochureUrl: url });
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Dynamic Specs */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-bold text-ink-secondary">
                    Spesifikasi Teknis (Key-Value)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setProdForm({
                        ...prodForm,
                        specs: [...prodForm.specs, { label: "", value: "" }],
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-accent"
                  >
                    <Plus className="h-3.5 w-3.5" /> Baris
                  </button>
                </div>
                <div className="space-y-2">
                  {prodForm.specs.map((spec, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        placeholder="Label"
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...prodForm.specs];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setProdForm({ ...prodForm, specs: next });
                        }}
                        className="w-2/5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-brand-accent"
                      />
                      <input
                        placeholder="Nilai"
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...prodForm.specs];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setProdForm({ ...prodForm, specs: next });
                        }}
                        className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-brand-accent"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setProdForm({
                            ...prodForm,
                            specs: prodForm.specs.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg border border-slate-200 px-2 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relasi Industri */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink-secondary">
                  Relasi Industri
                </label>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-200 p-2.5">
                  {industries.map((ind) => (
                    <label
                      key={ind.id}
                      className="flex cursor-pointer items-center gap-2 text-xs text-ink-primary"
                    >
                      <input
                        type="checkbox"
                        checked={prodForm.industryIds.includes(ind.id)}
                        onChange={() =>
                          setProdForm({
                            ...prodForm,
                            industryIds: toggleId(prodForm.industryIds, ind.id),
                          })
                        }
                      />
                      <span className="truncate">{ind.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Relasi Produk Terkait */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink-secondary">
                  Produk Terkait (Cross-selling)
                </label>
                <div className="max-h-32 space-y-1.5 overflow-y-auto rounded-lg border border-slate-200 p-2.5">
                  {products
                    .filter((p) => p.id !== prodForm.id)
                    .map((p) => (
                      <label
                        key={p.id}
                        className="flex cursor-pointer items-center gap-2 text-xs text-ink-primary"
                      >
                        <input
                          type="checkbox"
                          checked={prodForm.relatedIds.includes(p.id)}
                          onChange={() =>
                            setProdForm({
                              ...prodForm,
                              relatedIds: toggleId(prodForm.relatedIds, p.id),
                            })
                          }
                        />
                        <span className="truncate">{p.name}</span>
                      </label>
                    ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink-primary">
                <input
                  type="checkbox"
                  checked={prodForm.isFeatured}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, isFeatured: e.target.checked })
                  }
                />
                Tampilkan sebagai Produk Unggulan di Beranda
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-white hover:bg-brand-accent"
              >
                {prodForm.id ? "Perbarui Produk" : "Simpan Produk"}
              </button>
            </form>

            {/* Products List */}
            <div className="space-y-3 lg:col-span-7">
              {/* Filter Bar */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={prodSearch}
                    onChange={(e) => setProdSearch(e.target.value)}
                    placeholder="Cari nama produk, slug, atau ringkasan..."
                    className="w-full rounded-lg border border-slate-200 bg-surface-muted py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-accent focus:bg-white"
                  />
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <select
                    value={prodTypeFilter}
                    onChange={(e) =>
                      setProdTypeFilter(e.target.value as "ALL" | ProductType)
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-ink-primary outline-none focus:border-brand-accent"
                  >
                    <option value="ALL">Semua Tipe</option>
                    <option value="SOFTWARE">Elektronik &amp; IT</option>
                    <option value="HARDWARE">Mebeler / Perangkat</option>
                    <option value="SERVICE">Layanan</option>
                  </select>
                  <select
                    value={prodIndustryFilter}
                    onChange={(e) => setProdIndustryFilter(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-ink-primary outline-none focus:border-brand-accent"
                  >
                    <option value="ALL">Semua Industri</option>
                    {industries.map((ind) => (
                      <option key={ind.id} value={ind.id}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={prodFeaturedFilter}
                    onChange={(e) =>
                      setProdFeaturedFilter(
                        e.target.value as "ALL" | "FEATURED" | "REGULAR"
                      )
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-ink-primary outline-none focus:border-brand-accent"
                  >
                    <option value="ALL">Semua Status</option>
                    <option value="FEATURED">Unggulan Saja</option>
                    <option value="REGULAR">Non-Unggulan</option>
                  </select>
                </div>
                <div className="flex items-center justify-between text-xs text-ink-secondary">
                  <span>
                    Menampilkan <strong className="text-brand-primary">{filteredProducts.length}</strong> dari{" "}
                    <strong>{products.length}</strong> produk
                  </span>
                  {hasProdFilter && (
                    <button
                      type="button"
                      onClick={resetProdFilters}
                      className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-brand-primary"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset Filter
                    </button>
                  )}
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-ink-secondary">
                  Tidak ada produk yang sesuai dengan filter.
                </div>
              ) : (
                filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={p.imageUrl || "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/branding/logo-sadiga.png"}
                        alt={p.name}
                        className="h-16 w-20 rounded-xl border border-slate-100 bg-white object-contain p-1"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                            {PRODUCT_TYPE_LABELS[p.type]}
                          </span>
                          {p.isFeatured && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                              Unggulan
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 text-sm font-bold text-ink-primary">
                          {p.name}
                        </h3>
                        <p className="text-xs text-ink-secondary">
                          /{p.slug} • {p.industries.length} industri
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => editProduct(p)}
                        className="rounded-lg border border-slate-200 p-2 text-ink-secondary hover:border-brand-accent hover:text-brand-primary"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        className="rounded-lg border border-slate-200 p-2 text-ink-secondary hover:border-red-300 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* INDUSTRIES TAB */}
        {tab === "industries" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={saveIndustry}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="text-lg font-extrabold text-brand-primary">
                {indForm.id ? "Edit Industri" : "Tambah Industri"}
              </h2>
              <input
                required
                placeholder="Nama Industri"
                value={indForm.name}
                onChange={(e) =>
                  setIndForm({
                    ...indForm,
                    name: e.target.value,
                    slug: indForm.id ? indForm.slug : slugify(e.target.value),
                  })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Slug"
                value={indForm.slug}
                onChange={(e) =>
                  setIndForm({ ...indForm, slug: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Deskripsi solusi industri"
                value={indForm.description}
                onChange={(e) =>
                  setIndForm({ ...indForm, description: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <input
                  placeholder="URL Gambar / Ikon"
                  value={indForm.imageUrl}
                  onChange={(e) =>
                    setIndForm({ ...indForm, imageUrl: e.target.value })
                  }
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 bg-surface-muted px-3 py-2">
                  <Upload className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadFile(f, "industries");
                      if (url) setIndForm({ ...indForm, imageUrl: url });
                    }}
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-white hover:bg-brand-accent"
                >
                  Simpan Industri
                </button>
                {indForm.id && (
                  <button
                    type="button"
                    onClick={() => setIndForm(emptyIndustry)}
                    className="rounded-xl border border-slate-200 px-4 text-sm font-semibold"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {industries.map((ind) => (
                <div
                  key={ind.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <h3 className="text-sm font-bold text-ink-primary">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-ink-secondary">
                      /{ind.slug} • {ind._count?.products ?? 0} produk
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setIndForm({
                          id: ind.id,
                          name: ind.name,
                          slug: ind.slug,
                          description: ind.description || "",
                          imageUrl: ind.imageUrl || "",
                        })
                      }
                      className="rounded-lg border border-slate-200 p-2 hover:text-brand-primary"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteIndustry(ind.id)}
                      className="rounded-lg border border-slate-200 p-2 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* POSTS TAB */}
        {tab === "posts" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={savePost}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="text-lg font-extrabold text-brand-primary">
                {postForm.id ? "Edit Artikel / Event" : "Tambah Artikel / Event"}
              </h2>
              <input
                required
                placeholder="Judul"
                value={postForm.title}
                onChange={(e) =>
                  setPostForm({
                    ...postForm,
                    title: e.target.value,
                    slug: postForm.id ? postForm.slug : slugify(e.target.value),
                  })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={postForm.category}
                  onChange={(e) =>
                    setPostForm({ ...postForm, category: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="BLOG">BLOG</option>
                  <option value="NEWS">NEWS</option>
                  <option value="EVENT">EVENT</option>
                </select>
                <input
                  type="date"
                  value={postForm.eventDate}
                  onChange={(e) =>
                    setPostForm({ ...postForm, eventDate: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                rows={5}
                required
                placeholder="Konten artikel atau detail event..."
                value={postForm.content}
                onChange={(e) =>
                  setPostForm({ ...postForm, content: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <input
                  placeholder="URL Gambar Cover"
                  value={postForm.imageUrl}
                  onChange={(e) =>
                    setPostForm({ ...postForm, imageUrl: e.target.value })
                  }
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 bg-surface-muted px-3 py-2">
                  <Upload className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadFile(f, "posts");
                      if (url) setPostForm({ ...postForm, imageUrl: url });
                    }}
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-white hover:bg-brand-accent"
                >
                  Simpan Info
                </button>
                {postForm.id && (
                  <button
                    type="button"
                    onClick={() => setPostForm(emptyPost)}
                    className="rounded-xl border border-slate-200 px-4 text-sm font-semibold"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                      {post.category}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-ink-primary">
                      {post.title}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPostForm({
                          id: post.id,
                          title: post.title,
                          slug: post.slug,
                          category: post.category,
                          content: post.content,
                          imageUrl: post.imageUrl || "",
                          eventDate: post.eventDate
                            ? post.eventDate.slice(0, 10)
                            : "",
                        })
                      }
                      className="rounded-lg border border-slate-200 p-2 hover:text-brand-primary"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePost(post.id)}
                      className="rounded-lg border border-slate-200 p-2 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LEGALITAS TAB */}
        {tab === "legal" && (
          <div className="space-y-6">
            {/* Editable Legalitas Page Texts */}
            <form
              onSubmit={saveSetting}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-brand-primary">
                  Teks Halaman Legalitas
                </h2>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-primary px-5 py-2 text-xs font-bold text-white hover:bg-brand-accent"
                >
                  Simpan Teks
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Judul Halaman
                  </label>
                  <input
                    required
                    value={setting.legalTitle}
                    onChange={(e) =>
                      setSetting({ ...setting, legalTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Nomor AHU (Summary)
                  </label>
                  <input
                    value={setting.legalAhuNo}
                    onChange={(e) =>
                      setSetting({ ...setting, legalAhuNo: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Dasar Akta (Summary)
                  </label>
                  <input
                    value={setting.legalAktaNo}
                    onChange={(e) =>
                      setSetting({ ...setting, legalAktaNo: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Kedudukan Notaris
                  </label>
                  <input
                    value={setting.legalNotary}
                    onChange={(e) =>
                      setSetting({ ...setting, legalNotary: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    Deskripsi Header Legalitas
                  </label>
                  <input
                    value={setting.legalSubtitle}
                    onChange={(e) =>
                      setSetting({ ...setting, legalSubtitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </form>

            {/* Legal Documents CRUD */}
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={saveLegalDoc}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-brand-primary">
                    {legalForm.id ? "Edit Dokumen" : "Tambah Dokumen PDF"}
                  </h2>
                  {legalForm.id && (
                    <button
                      type="button"
                      onClick={() => setLegalForm(emptyLegal)}
                      className="text-xs font-semibold text-ink-secondary hover:text-brand-primary"
                    >
                      Batal
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <input
                    placeholder="Kode (01)"
                    value={legalForm.code}
                    onChange={(e) =>
                      setLegalForm({ ...legalForm, code: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Badge (Kemenkum RI)"
                    value={legalForm.badge}
                    onChange={(e) =>
                      setLegalForm({ ...legalForm, badge: e.target.value })
                    }
                    className="col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <input
                  required
                  placeholder="Judul Dokumen"
                  value={legalForm.title}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Subjudul / Nomor Surat"
                  value={legalForm.subtitle}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, subtitle: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Tanggal Terbit"
                    value={legalForm.issuedDate}
                    onChange={(e) =>
                      setLegalForm({ ...legalForm, issuedDate: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Urutan"
                    value={legalForm.sortOrder}
                    onChange={(e) =>
                      setLegalForm({
                        ...legalForm,
                        sortOrder: Number(e.target.value),
                      })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  placeholder="Notaris / Penerbit"
                  value={legalForm.notary}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, notary: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Jml Halaman (1 Halaman)"
                    value={legalForm.pages}
                    onChange={(e) =>
                      setLegalForm({ ...legalForm, pages: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Ukuran (±80 KB)"
                    value={legalForm.size}
                    onChange={(e) =>
                      setLegalForm({ ...legalForm, size: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Deskripsi dokumen..."
                  value={legalForm.description}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-secondary">
                    File PDF (URL atau Upload Supabase Storage)
                  </label>
                  <div className="flex gap-2">
                    <input
                      required
                      placeholder="https://.../dokumen.pdf"
                      value={legalForm.fileUrl}
                      onChange={(e) =>
                        setLegalForm({ ...legalForm, fileUrl: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-surface-muted px-3 py-2 text-xs font-semibold hover:bg-brand-light">
                      <Upload className="h-4 w-4" />
                      <input
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await uploadFile(f, "legal");
                          if (url) {
                            const kb = f.size / 1024;
                            const sizeText =
                              kb >= 1024
                                ? `±${(kb / 1024).toFixed(1)} MB`
                                : `±${Math.round(kb)} KB`;
                            setLegalForm({
                              ...legalForm,
                              fileUrl: url,
                              filename: f.name,
                              size: legalForm.size || sizeText,
                            });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink-primary">
                  <input
                    type="checkbox"
                    checked={legalForm.isActive}
                    onChange={(e) =>
                      setLegalForm({ ...legalForm, isActive: e.target.checked })
                    }
                  />
                  Tampilkan di halaman /legalitas
                </label>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-white hover:bg-brand-accent"
                >
                  {legalForm.id ? "Perbarui Dokumen" : "Simpan Dokumen"}
                </button>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {legalDocs.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-ink-secondary">
                    Belum ada dokumen legalitas.
                  </div>
                ) : (
                  legalDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                            {doc.code} • {doc.badge}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              doc.isActive
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {doc.isActive ? "Aktif" : "Disembunyikan"}
                          </span>
                        </div>
                        <h3 className="mt-1 text-sm font-bold text-ink-primary">
                          {doc.title}
                        </h3>
                        <p className="text-xs text-ink-secondary">
                          {doc.subtitle} • {doc.issuedDate}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg border border-slate-200 p-2 text-ink-secondary hover:border-brand-accent hover:text-brand-primary"
                          title="Buka PDF"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            setLegalForm({
                              id: doc.id,
                              code: doc.code,
                              badge: doc.badge,
                              title: doc.title,
                              subtitle: doc.subtitle,
                              issuedDate: doc.issuedDate,
                              notary: doc.notary || "",
                              pages: doc.pages || "",
                              size: doc.size || "",
                              description: doc.description,
                              fileUrl: doc.fileUrl,
                              filename: doc.filename || "",
                              sortOrder: doc.sortOrder,
                              isActive: doc.isActive,
                            })
                          }
                          className="rounded-lg border border-slate-200 p-2 text-ink-secondary hover:border-brand-accent hover:text-brand-primary"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteLegalDoc(doc.id)}
                          className="rounded-lg border border-slate-200 p-2 text-ink-secondary hover:border-red-300 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {tab === "users" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={saveUser}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="text-lg font-extrabold text-brand-primary">
                {userForm.id ? "Edit User" : "Tambah User"}
              </h2>
              <input
                required
                placeholder="Nama Lengkap"
                value={userForm.name}
                onChange={(e) =>
                  setUserForm({ ...userForm, name: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email Login"
                value={userForm.email}
                onChange={(e) =>
                  setUserForm({ ...userForm, email: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="password"
                required={!userForm.id}
                minLength={6}
                placeholder={
                  userForm.id
                    ? "Password Baru (kosongkan jika tidak diubah)"
                    : "Password (min. 6 karakter)"
                }
                value={userForm.password}
                onChange={(e) =>
                  setUserForm({ ...userForm, password: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="flex items-center justify-between gap-3">
                <select
                  value={userForm.role}
                  onChange={(e) =>
                    setUserForm({ ...userForm, role: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="EDITOR">EDITOR</option>
                </select>
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink-primary">
                  <input
                    type="checkbox"
                    checked={userForm.isActive}
                    onChange={(e) =>
                      setUserForm({ ...userForm, isActive: e.target.checked })
                    }
                  />
                  Aktif
                </label>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-white hover:bg-brand-accent"
                >
                  Simpan User
                </button>
                {userForm.id && (
                  <button
                    type="button"
                    onClick={() => setUserForm(emptyUser)}
                    className="rounded-xl border border-slate-200 px-4 text-sm font-semibold"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                        {u.role}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          u.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {u.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-ink-primary">
                      {u.name}
                    </h3>
                    <p className="text-xs text-ink-secondary">{u.email}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setUserForm({
                          id: u.id,
                          name: u.name,
                          email: u.email,
                          password: "",
                          role: u.role,
                          isActive: u.isActive,
                        })
                      }
                      className="rounded-lg border border-slate-200 p-2 hover:text-brand-primary"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    {u.id !== currentUserId && (
                      <button
                        type="button"
                        onClick={() => deleteUser(u.id)}
                        className="rounded-lg border border-slate-200 p-2 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === "settings" && (
          <form
            onSubmit={saveSetting}
            className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-extrabold text-brand-primary">
              Pengaturan Global Website
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Nama Perusahaan
                </label>
                <input
                  required
                  value={setting.companyName}
                  onChange={(e) =>
                    setSetting({ ...setting, companyName: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  URL Logo
                </label>
                <input
                  required
                  value={setting.logoUrl}
                  onChange={(e) =>
                    setSetting({ ...setting, logoUrl: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  WhatsApp Elektronik &amp; IT (628xxx)
                </label>
                <input
                  required
                  value={setting.waSoftware}
                  onChange={(e) =>
                    setSetting({ ...setting, waSoftware: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  WhatsApp Mebeler (628xxx)
                </label>
                <input
                  required
                  value={setting.waHardware}
                  onChange={(e) =>
                    setSetting({ ...setting, waHardware: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Email Perusahaan
                </label>
                <input
                  required
                  type="email"
                  value={setting.email}
                  onChange={(e) =>
                    setSetting({ ...setting, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-ink-secondary">
                  Alamat Perusahaan
                </label>
                <textarea
                  required
                  rows={3}
                  value={setting.address}
                  onChange={(e) =>
                    setSetting({ ...setting, address: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-brand-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-accent"
            >
              Simpan Pengaturan
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
