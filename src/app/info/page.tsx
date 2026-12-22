import React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { getPosts } from "@/lib/data";
import { formatDateID } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Info, Berita & Event",
  description:
    "Artikel edukasi, berita terbaru, dan jadwal event dari CV. SADIGA JAYA UTAMA.",
};

const CATEGORIES = ["ALL", "BLOG", "NEWS", "EVENT"];

export default async function InfoPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = (params.category || "ALL").toUpperCase();
  const posts = await getPosts(activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-3xl border border-slate-200/80 bg-gradient-to-r from-brand-light to-white p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
          Publikasi
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
          Info, Berita &amp; Event
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
          Ikuti perkembangan produk, tips implementasi teknologi, dan jadwal
          acara terbaru kami.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={cat === "ALL" ? "/info" : `/info?category=${cat}`}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
              activeCategory === cat
                ? "bg-brand-primary text-white"
                : "bg-surface-muted text-ink-secondary hover:bg-brand-light hover:text-brand-primary"
            }`}
          >
            {cat === "ALL" ? "Semua" : cat}
          </Link>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-surface-muted p-12 text-center text-sm text-ink-secondary">
          Belum ada artikel pada kategori ini.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/info/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={post.imageUrl || "/assets/img/blog/grid/post-1.png"}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="inline-flex w-fit rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold uppercase text-brand-primary">
                  {post.category}
                </span>
                <h2 className="mt-3 text-lg font-bold leading-snug text-ink-primary group-hover:text-brand-primary">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-secondary">
                  {post.content}
                </p>
                <div className="mt-4 flex items-center justify-between pt-3 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.eventDate
                      ? formatDateID(post.eventDate)
                      : formatDateID(post.createdAt)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-accent">
                    Baca <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
