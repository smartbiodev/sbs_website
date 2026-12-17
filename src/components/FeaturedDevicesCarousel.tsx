"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FEATURED_DEVICES_SECTION } from "@/data/home";

export function FeaturedDevicesCarousel({
  data = FEATURED_DEVICES_SECTION,
}: {
  data?: typeof FEATURED_DEVICES_SECTION;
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
    const step = firstCard ? firstCard.offsetWidth + 24 : 484;
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="devices"
      className="overflow-hidden bg-[#F7F9FC] py-14 sm:py-16 lg:min-h-[765px] lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px]">
            {data.title}
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              aria-label="Previous security product"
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
              aria-label="Next security product"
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

        {/* Horizontal Product Cards Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="custom-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth"
        >
          {data.devices.map((device) => (
            <Link
              key={device.id}
              href={device.href}
              className="group block w-[280px] shrink-0 snap-start overflow-hidden rounded-[6px] bg-white p-[5px] shadow-[3px_4px_16px_0px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[3px_6px_22px_0px_rgba(0,0,0,0.1)] sm:w-[360px] lg:h-[538px] lg:w-[460px]"
            >
              {/* Image Box (450 x 299) */}
              <div className="flex h-[220px] w-full items-center justify-center overflow-hidden bg-[#F6F8FB] p-6 sm:h-[260px] lg:h-[299px]">
                <img
                  src={device.image}
                  alt={device.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Copy */}
              <div className="px-[25px] pb-[28px] pt-[24px]">
                <h3 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-normal tracking-[0] text-[#11253E] sm:text-[22px]">
                  {device.name}
                </h3>
                <p className="mt-3 max-w-[400px] whitespace-pre-line font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
                  {device.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
