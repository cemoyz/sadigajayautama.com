import React from "react";
import Link from "next/link";
import { ProductType } from "@/lib/types";
import { PRODUCT_TYPE_LABELS } from "@/lib/utils";

interface ProductCardProps {
  product: {
    name: string;
    slug: string;
    type: ProductType;
    summary: string;
    imageUrl: string | null;
    isFeatured?: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/produk/${product.slug}`}
      className="group flex h-full flex-col bg-white"
    >
      {/* Moonex Editorial Sharp Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-slate-100 bg-white">
        <img
          src={
            product.imageUrl ||
            "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-1.png"
          }
          alt={product.name}
          className="h-full w-full object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-brand-primary/0 transition-colors duration-300 group-hover:bg-brand-primary/15" />
        {product.isFeatured && (
          <span className="absolute left-4 top-4 bg-brand-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            Unggulan
          </span>
        )}
      </div>

      {/* Moonex Minimal Meta & Hairline Bottom */}
      <div className="flex flex-1 flex-col border-b border-slate-200 pb-6 pt-5 transition-colors group-hover:border-brand-accent">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-accent">
              {PRODUCT_TYPE_LABELS[product.type]}
            </p>
            <h3 className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-ink-primary transition-colors group-hover:text-brand-primary">
              {product.name}
            </h3>
          </div>
          <span className="mt-1 shrink-0 text-brand-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-accent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="h-4 w-4"
              viewBox="0 0 17 17"
            >
              <path d="M16 .997V10h-1V2.703L4.683 13l-.707-.708L14.291 1.997H6.975v-1H16z" />
            </svg>
          </span>
        </div>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
          {product.summary}
        </p>
      </div>
    </Link>
  );
}
