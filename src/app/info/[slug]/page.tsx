import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { getPostBySlug } from "@/lib/data";
import { formatDateID } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.title,
    description: post.content.slice(0, 140),
  };
}

export default async function InfoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/info"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-secondary hover:text-brand-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Info &amp; Event
      </Link>

      <div className="mb-6">
        <span className="inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-bold uppercase text-brand-primary">
          {post.category}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-brand-primary sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            Dipublikasikan: {formatDateID(post.createdAt)}
          </span>
          {post.eventDate && (
            <span className="rounded-lg bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              Jadwal Event: {formatDateID(post.eventDate)}
            </span>
          )}
        </div>
      </div>

      {post.imageUrl && (
        <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-surface-muted shadow-card">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      )}

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-base leading-relaxed text-ink-secondary shadow-sm sm:p-8">
        {paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>
    </article>
  );
}
