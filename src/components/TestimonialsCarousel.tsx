"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS_SECTION } from "@/data/home";

export function TestimonialsCarousel({
  data = TESTIMONIALS_SECTION,
}: {
  data?: typeof TESTIMONIALS_SECTION;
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
    const step = firstCard ? firstCard.offsetWidth + 24 : 480;
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-y border-slate-100 bg-white py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header Row (W: 1280, H: 45, Horizontal, Center-aligned, Space-between) */}
        <div className="flex min-h-[45px] items-center justify-between gap-4">
          <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px]">
            {data.title}
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              aria-label="Previous testimonial"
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
              aria-label="Next testimonial"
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

        {/* Horizontal Testimonials Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="custom-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth"
        >
          {data.items.map((item) => (
            <article
              key={item.id}
              className="flex w-[88vw] max-w-[600px] shrink-0 snap-start items-center gap-3.5 overflow-hidden rounded-[6px] border border-slate-100 bg-white pr-3 shadow-[3px_4px_16px_0px_rgba(0,0,0,0.05)] sm:w-[520px] sm:gap-5 sm:pr-5 lg:h-[120px] lg:w-[600px]"
            >
              {item.tileImage ? (
                <div
                  className="h-20 w-20 shrink-0 overflow-hidden sm:h-[120px] sm:w-[120px]"
                  style={{ backgroundColor: item.tileBg }}
                >
                  <img
                    src={item.tileImage}
                    alt={item.company}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="flex h-20 w-20 shrink-0 items-center justify-center text-xs font-extrabold tracking-wider text-white sm:h-[120px] sm:w-[120px]"
                  style={{ backgroundColor: item.tileBg }}
                >
                  {item.shortMark}
                </div>
              )}
              <div className="py-3">
                <p className="line-clamp-3 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.55] text-[#11253E] sm:text-[14px]">
                  {item.quote}
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#536178]">
                  {item.company}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
