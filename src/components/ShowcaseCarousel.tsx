"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { SHOWCASE_SECTION } from "@/data/home";

export function ShowcaseCarousel({
  data = SHOWCASE_SECTION,
}: {
  data?: typeof SHOWCASE_SECTION;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : 351;
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <section id="products" className="bg-white py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header Row (W: 1280, H: 72, Horizontal, Center-aligned, Space-between) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <h2 className="whitespace-pre-line font-[family-name:var(--font-poppins)] text-[24px] font-semibold leading-normal tracking-[0] text-[#0B1B2F]">
            {data.title}
          </h2>

          <p className="font-[family-name:var(--font-poppins)] text-[16px] font-medium leading-normal tracking-[0] text-[#536178] md:max-w-[530px]">
            {data.subtitle}
          </p>
        </div>

        {/* Action & Carousel Controls Row */}
        <div className="mt-[25px] flex items-center justify-between gap-4">
          <Link
            href={data.ctaHref}
            className="inline-flex h-[45px] min-w-[180px] items-center justify-center gap-[10px] overflow-hidden rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-[29px] py-[15px] font-[family-name:var(--font-poppins)] text-[13px] font-medium leading-none text-white shadow-sm transition-all hover:from-[#0F65E8] hover:to-[#0034A6]"
          >
            <span>{data.ctaLabel}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              aria-label="Previous solution category"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                canScrollLeft
                  ? "border-slate-300 bg-white text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC]"
                  : "cursor-not-allowed border-slate-200 bg-white text-slate-300"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              aria-label="Next solution category"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                canScrollRight
                  ? "bg-[#DCE8FF] text-[#0052CC] hover:bg-[#C6DAFF]"
                  : "cursor-not-allowed border border-slate-200 bg-white text-slate-300"
              }`}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Solution Cards Carousel */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="custom-scrollbar mt-[25px] flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth"
        >
          {data.cards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              aria-label={card.title}
              className={`group relative flex aspect-[331/451] w-[260px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[12px] bg-gradient-to-b ${card.bgClass} shadow-md transition-transform duration-300 hover:-translate-y-1 sm:w-[310px] lg:h-[451px] lg:w-[331px]`}
            >
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {!card.hasEmbeddedLabel && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                  />
                  <div className="relative z-10 p-6">
                    <h3 className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold uppercase tracking-wide text-white">
                      {card.title}
                    </h3>
                  </div>
                </>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
