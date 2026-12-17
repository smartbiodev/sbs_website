"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { IMPACT_SECTION } from "@/data/home";

export function ImpactSection({
  data = IMPACT_SECTION,
}: {
  data?: typeof IMPACT_SECTION;
}) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swapDirection, setSwapDirection] = useState<"next" | "prev">("next");
  const [swapSeq, setSwapSeq] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  const visibleRows = selectedTag
    ? data.rows.filter((r) => r.tags.includes(selectedTag))
    : data.rows;

  const total = visibleRows.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const currentRow = visibleRows[safeIndex];
  const nextRow = total > 1 ? visibleRows[(safeIndex + 1) % total] : null;

  const allTags = Array.from(new Set(data.rows.flatMap((r) => r.tags)));

  const goToIndex = (nextIdx: number, direction: "next" | "prev") => {
    if (total <= 1) return;
    const normalized = (nextIdx + total) % total;
    setSwapDirection(direction);
    setActiveIndex(normalized);
    setSwapSeq((s) => s + 1);
  };

  const handleNext = () => goToIndex(safeIndex + 1, "next");
  const handlePrev = () => goToIndex(safeIndex - 1, "prev");

  const handleFilterChange = (tag: string | null) => {
    setSelectedTag(tag);
    setSwapDirection("next");
    setActiveIndex(0);
    setSwapSeq((s) => s + 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    pointerStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || pointerStartX.current === null || total <= 1) return;
    const delta = e.clientX - pointerStartX.current;
    // Clamp drag feedback so the card feels tactile without flying off-screen
    setDragOffset(Math.max(-90, Math.min(90, delta * 0.45)));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    isDragging.current = false;
    setDragOffset(0);

    if (total <= 1) return;
    if (delta <= -45) {
      handleNext();
    } else if (delta >= 45) {
      handlePrev();
    }
  };

  return (
    <section id="impact" className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="type-h2 max-w-[401px] text-[#0B1B2F]">
            {data.title}
          </h2>
          <p className="type-lead max-w-[497px] text-[#536178]">
            {data.subtitle}
          </p>
        </div>

        {/* Interactive Capability Filter Pills + Swap Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => handleFilterChange(null)}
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
                  onClick={() => handleFilterChange(isSelected ? null : tag)}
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

          {total > 1 && (
            <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
              <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#536178]">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous case study card"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#11253E] transition-all hover:border-[#0041B8] hover:bg-[#0041B8] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next case study card"
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0041B8] px-3.5 font-[family-name:var(--font-poppins)] text-[12px] font-medium text-white shadow-sm transition-all hover:bg-[#003499] active:scale-95"
                >
                  <span>Swap Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Animated Swappable Card Deck */}
        {currentRow && (
          <div className="relative mt-8">
            {/* Active Swappable Card Row */}
            <div
              key={`${currentRow.id}-${swapSeq}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              style={
                dragOffset !== 0
                  ? {
                      transform: `translate3d(${dragOffset}px, 0, 0) rotate(${dragOffset * 0.025}deg)`,
                      transition: "none",
                    }
                  : undefined
              }
              className={`relative z-10 flex cursor-grab touch-pan-y select-none flex-col gap-[20px] active:cursor-grabbing lg:flex-row lg:items-stretch ${
                swapDirection === "next"
                  ? "animate-card-swap-next"
                  : "animate-card-swap-prev"
              }`}
            >
              {/* Left White Feature Card (Narrative + Image) */}
              <article className="flex flex-1 flex-col justify-between gap-6 rounded-[6px] border border-[#0041B8]/25 bg-white p-6 shadow-[0_10px_30px_rgba(11,27,47,0.08)] sm:px-[40px] sm:py-[50px] md:flex-row md:items-center lg:min-h-[480px]">
                {/* Left Narrative Column */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#EEF4FF] px-3 py-1 font-[family-name:var(--font-poppins)] text-[11px] font-semibold text-[#0041B8]">
                        {currentRow.highlightLabel || "Deployment Case Study"}
                      </span>
                      {total > 1 && (
                        <span className="font-[family-name:var(--font-poppins)] text-[11px] font-medium text-[#64748B]">
                          Swipe or click Swap Next
                        </span>
                      )}
                    </div>

                    <h3 className="type-h3 max-w-[381px] text-[#11253E]">
                      {currentRow.title}
                    </h3>
                    <p className="type-body mt-4 max-w-[560px] text-[#536178]">
                      {currentRow.description}
                    </p>
                  </div>

                  {/* Interactive Capability Tag Pills */}
                  <div className="mt-6 flex flex-wrap gap-[10px]">
                    {currentRow.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFilterChange(selectedTag === tag ? null : tag);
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

                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <Link
                      href="/solutions"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0041B8] hover:underline"
                    >
                      <span>Explore Solution</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {total > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNext();
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#536178] transition-colors hover:text-[#0041B8]"
                      >
                        <span>Next Case Study</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Vertical Tech / Lifestyle Visual */}
                <div className="shrink-0 overflow-hidden rounded-[6px] bg-slate-900 md:w-[250px] lg:h-[380px] lg:w-[275px]">
                  <img
                    src={currentRow.image}
                    alt={currentRow.imageAlt}
                    loading="lazy"
                    draggable={false}
                    className="h-72 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-full"
                  />
                </div>
              </article>

              {/* Right 2 Stacked Stat Blocks (W: 306) */}
              <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:gap-5 lg:flex lg:w-[306px] lg:flex-col lg:justify-between">
                {currentRow.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-1 flex-col">
                    <div className="flex h-[96px] w-full items-center justify-center rounded-[3px] bg-white px-3 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:h-[141px] sm:px-4">
                      <p
                        className={`type-stat ${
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

            {/* Stacked Next Card Peek (Click to swap next card forward) */}
            {nextRow && (
              <button
                type="button"
                onClick={handleNext}
                className="group relative z-0 mx-auto -mt-2 flex w-[96%] cursor-pointer items-center justify-between rounded-b-[6px] border border-t-0 border-[#CBD5E1] bg-[#EEF4FF]/70 px-5 py-3 text-left transition-all duration-200 hover:bg-[#E2ECFF] sm:w-[98%] sm:px-8"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="shrink-0 rounded bg-white px-2 py-0.5 font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-wide text-[#0041B8]">
                    Next Card
                  </span>
                  <span className="truncate font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#11253E]">
                    {nextRow.title}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#0041B8] transition-transform group-hover:translate-x-1">
                  <span>Swap in</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            )}

            {/* Dot Indicators */}
            {total > 1 && (
              <div className="mt-5 flex items-center justify-center gap-2">
                {visibleRows.map((row, idx) => (
                  <button
                    key={row.id}
                    type="button"
                    aria-label={`Show case study ${idx + 1}: ${row.title}`}
                    onClick={() =>
                      goToIndex(idx, idx >= safeIndex ? "next" : "prev")
                    }
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === safeIndex
                        ? "w-7 bg-[#0041B8]"
                        : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
