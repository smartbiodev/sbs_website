"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { BENTO_SECTION } from "@/data/home";

export function BentoGrid({
  data = BENTO_SECTION,
}: {
  data?: typeof BENTO_SECTION;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCard = data.cards.find((c) => c.id === selectedId && !c.isVisualCenter);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <section id="solutions" className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px]">
            {data.title}
          </h2>
          <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
            {data.subtitle}
          </p>
        </div>

        {/* Mobile/Tablet Left-Right Scroll Controls */}
        <div className="mt-5 flex items-center justify-end gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll services left"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll services right"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#DCE8FF] text-[#0052CC] hover:bg-[#C6DAFF]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Horizontal Scroll on Mobile/Tablet + 3x2 Pastel Grid on Desktop */}
        <div
          ref={trackRef}
          className="custom-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-[20px] lg:overflow-visible lg:pb-0"
        >
          {data.cards.map((card) =>
            card.isVisualCenter ? (
              <div
                key={card.id}
                className={`group relative flex min-h-[240px] w-[280px] shrink-0 snap-start items-end justify-center overflow-hidden sm:w-[320px] lg:h-[364px] lg:w-auto ${card.bgClass} ${card.radiusClass ?? "rounded-2xl"}`}
              >
                <img
                  src={card.image}
                  alt="Smart mobile security management"
                  loading="lazy"
                  className="h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  setSelectedId(selectedId === card.id ? null : card.id)
                }
                className={`group flex min-h-[240px] w-[280px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:w-[320px] lg:h-[364px] lg:w-auto ${card.bgClass} ${card.radiusClass ?? "rounded-2xl"} ${
                  selectedId === card.id ? "ring-2 ring-[#0041B8]" : ""
                } p-6 sm:px-[38px] sm:py-[44px]`}
              >
                <div>
                  <h3 className="max-w-[240px] whitespace-pre-line font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-normal tracking-[0] text-[#11253E] sm:text-[22px]">
                    {card.title}
                  </h3>
                  <p className="mt-5 max-w-[336px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
                    {card.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#0041B8] opacity-80 transition-opacity group-hover:opacity-100">
                  {selectedId === card.id ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Selected Service</span>
                    </>
                  ) : (
                    <>
                      <span>Learn more</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </span>
              </button>
            )
          )}
        </div>

        {/* Interactive Selected Service Action Bar */}
        {selectedCard && (
          <div className="animate-modal-in mt-6 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[#0041B8]/25 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1B2F]">
                {selectedCard.title?.replace("\n", " ")}
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-poppins)] text-[13px] text-[#536178]">
                Includes on-site assessment, certified hardware provisioning, and SLA-backed support.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <Link
                href="/solutions"
                className="inline-flex h-[40px] items-center gap-1.5 rounded-[4px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-5 font-[family-name:var(--font-poppins)] text-[12px] font-medium text-white"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
