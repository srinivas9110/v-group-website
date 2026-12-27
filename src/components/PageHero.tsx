import React from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
}: PageHeroProps) {
  return (
    <section className="relative border-b border-[#DECBB2]/60 bg-[#F7F5F0] pt-24 pb-12 sm:pt-28 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/20 bg-white/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E05A16]" />
              {eyebrow}
            </span>
            <h1 className="mt-5 font-serif text-[clamp(2rem,4.4vw,3.4rem)] font-semibold tracking-tight leading-[1.06] text-[#122022]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#122022]/75 sm:text-lg">
              {description}
            </p>
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
