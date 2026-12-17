"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BENTO_SECTION } from "@/data/home";

export function BentoGrid({
  data = BENTO_SECTION,
}: {
  data?: typeof BENTO_SECTION;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCard = data.cards.find((c) => c.id === selectedId && !c.isVisualCenter);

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

        {/* 3x2 Pastel Grid (413 x 364 cards, gap 20px) */}
        <div className="mt-10 grid grid-cols-1 gap-[20px] md:grid-cols-3">
          {data.cards.map((card) =>
            card.isVisualCenter ? (
              <div
                key={card.id}
                className={`group relative flex min-h-[280px] items-end justify-center overflow-hidden ${card.bgClass} ${card.radiusClass ?? "rounded-2xl"} lg:h-[364px]`}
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
                className={`group flex min-h-[210px] cursor-pointer flex-col justify-between overflow-hidden text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${card.bgClass} ${card.radiusClass ?? "rounded-2xl"} ${
                  selectedId === card.id ? "ring-2 ring-[#0041B8]" : ""
                } p-6 sm:min-h-[280px] sm:px-[38px] sm:py-[44px] lg:h-[364px]`}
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
