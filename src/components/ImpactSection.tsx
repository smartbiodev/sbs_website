"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { IMPACT_SECTION } from "@/data/home";

export function ImpactSection({
  data = IMPACT_SECTION,
}: {
  data?: typeof IMPACT_SECTION;
}) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeRowId, setActiveRowId] = useState<string>(data.rows[0]?.id ?? "");

  const visibleRows = selectedTag
    ? data.rows.filter((r) => r.tags.includes(selectedTag))
    : data.rows;

  const allTags = Array.from(new Set(data.rows.flatMap((r) => r.tags)));

  return (
    <section id="impact" className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="max-w-[401px] font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px]">
            {data.title}
          </h2>
          <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
            {data.subtitle}
          </p>
        </div>

        {/* Interactive Capability Filter Pills */}
        <div className="no-scrollbar mt-6 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-[family-name:var(--font-poppins)] text-[12px] font-medium transition-colors ${
              selectedTag === null
                ? "bg-[#0041B8] text-white"
                : "border border-[#CBD5E1] bg-white text-[#536178] hover:border-[#0041B8] hover:text-[#0041B8]"
            }`}
          >
            All Deployments
          </button>
          {allTags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(isSelected ? null : tag)}
                className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-[family-name:var(--font-poppins)] text-[12px] font-medium transition-colors ${
                  isSelected
                    ? "bg-[#0041B8] text-white"
                    : "border border-[#CBD5E1] bg-white text-[#536178] hover:border-[#0041B8] hover:text-[#0041B8]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Stacked Case Study Rows */}
        <div className="mt-8 space-y-6 lg:space-y-8">
          {visibleRows.map((row) => {
            const isActive = activeRowId === row.id;
            return (
              <div
                key={row.id}
                onClick={() => setActiveRowId(row.id)}
                className="flex flex-col gap-[20px] lg:flex-row lg:items-stretch"
              >
                {/* Left White Feature Card (Narrative + Image) */}
                <article
                  className={`flex flex-1 flex-col justify-between gap-6 rounded-[6px] border bg-white p-6 transition-all duration-200 sm:px-[40px] sm:py-[50px] md:flex-row md:items-center lg:min-h-[480px] ${
                    isActive
                      ? "border-[#0041B8]/30 shadow-[0_8px_28px_rgba(11,27,47,0.07)]"
                      : "border-transparent hover:border-[#CBD5E1]"
                  }`}
                >
                  {/* Left Narrative Column */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="max-w-[381px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-normal tracking-[0] text-[#11253E] sm:text-[22px]">
                        {row.title}
                      </h3>
                      <p className="mt-4 max-w-[560px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
                        {row.description}
                      </p>
                    </div>

                    {/* Interactive Capability Tag Pills */}
                    <div className="mt-6 flex flex-wrap gap-[10px]">
                      {row.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTag(selectedTag === tag ? null : tag);
                          }}
                          className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[3px] p-[10px] font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-none tracking-[0] transition-colors ${
                            selectedTag === tag
                              ? "bg-[#0041B8] text-white"
                              : "bg-[#F7F9FC] text-[#1877F2] hover:bg-[#DCE8FF]"
                          }`}
                        >
                          {selectedTag === tag && (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          )}
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-5">
                      <Link
                        href="/solutions"
                        className="inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0041B8] hover:underline"
                      >
                        <span>Explore Solution</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Vertical Tech / Lifestyle Visual */}
                  <div className="shrink-0 overflow-hidden rounded-[6px] bg-slate-900 md:w-[250px] lg:h-[380px] lg:w-[275px]">
                    <img
                      src={row.image}
                      alt={row.imageAlt}
                      loading="lazy"
                      className="h-72 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-full"
                    />
                  </div>
                </article>

                {/* Right 2 Stacked Stat Blocks (W: 306) */}
                <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:gap-5 lg:flex lg:w-[306px] lg:flex-col lg:justify-between">
                  {row.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-1 flex-col">
                      <div className="flex h-[96px] w-full items-center justify-center rounded-[3px] bg-white px-3 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:h-[141px] sm:px-4">
                        <p
                          className={`font-[family-name:var(--font-poppins)] text-[32px] font-semibold leading-normal tracking-[0] sm:text-[56.67px] ${
                            stat.color === "blue" ? "text-[#1877F2]" : "text-[#E14275]"
                          }`}
                        >
                          {stat.value}
                        </p>
                      </div>
                      <p className="mt-2.5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold leading-normal tracking-[0] text-[#11253E] sm:mt-3 sm:text-[15px]">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 font-[family-name:var(--font-poppins)] text-[11px] font-medium leading-normal tracking-[0] text-[#536178] sm:mt-1 sm:text-[12px]">
                        {stat.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
