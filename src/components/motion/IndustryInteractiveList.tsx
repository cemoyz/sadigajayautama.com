"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IndustryDTO } from "@/lib/types";

interface IndustryInteractiveListProps {
  industries: IndustryDTO[];
}

export function IndustryInteractiveList({
  industries,
}: IndustryInteractiveListProps) {
  const [activeId, setActiveId] = useState<string | null>(
    industries[0]?.id ?? null
  );
  const activeIndustry = industries.find((i) => i.id === activeId);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Interactive Editorial Rows */}
      <div className="divide-y divide-white/20 border-y border-white/20 lg:col-span-8">
        {industries.map((ind, idx) => {
          const isActive = ind.id === activeId;
          return (
            <Link
              key={ind.id}
              href={`/industri/${ind.slug}`}
              onMouseEnter={() => setActiveId(ind.id)}
              onFocus={() => setActiveId(ind.id)}
              className={`group grid items-center gap-4 py-7 transition-all duration-300 sm:px-5 md:grid-cols-12 ${
                isActive ? "bg-white/10" : "hover:bg-white/5"
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200 md:col-span-1">
                0{idx + 1}
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl md:col-span-6">
                {ind.name}
              </h3>
              <p className="line-clamp-2 text-xs leading-relaxed text-blue-100/80 md:col-span-3">
                {ind.description}
              </p>
              <div className="flex items-center justify-between md:col-span-2 md:justify-end md:gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-blue-200">
                  {ind._count?.products ?? 0} Solusi
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className={`h-5 w-5 text-white transition-transform duration-300 ${
                    isActive
                      ? "-translate-y-1 translate-x-1 scale-110"
                      : "group-hover:-translate-y-1 group-hover:translate-x-1"
                  }`}
                  viewBox="0 0 17 17"
                >
                  <path d="M16 .997V10h-1V2.703L4.683 13l-.707-.708L14.291 1.997H6.975v-1H16z" />
                </svg>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Moonex Hover Preview Frame */}
      <div className="hidden lg:col-span-4 lg:block">
        <div className="relative aspect-[4/3] overflow-hidden border border-white/20 bg-white/10 shadow-2xl">
          {industries.map((ind) => (
            <img
              key={ind.id}
              src={
                ind.imageUrl ||
                "https://fnmtgacuwoldcexbzumr.supabase.co/storage/v1/object/public/catalog/products/work-1.png"
              }
              alt={ind.name}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                ind.id === activeId
                  ? "scale-100 opacity-100"
                  : "scale-105 opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200">
              Preview Sektor
            </p>
            <p className="mt-1 text-lg font-extrabold text-white">
              {activeIndustry?.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
