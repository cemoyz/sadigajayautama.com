import React from "react";

interface MarqueeTickerProps {
  items: string[];
}

export function MarqueeTicker({ items }: MarqueeTickerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden border-y border-slate-200 bg-brand-light/70 py-4">
      <div className="animate-sju-marquee items-center gap-10">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-10 whitespace-nowrap"
          >
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand-primary sm:text-base">
              {label}
            </span>
            <span className="h-2 w-2 rounded-full bg-brand-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}
