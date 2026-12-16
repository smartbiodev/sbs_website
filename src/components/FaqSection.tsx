"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_SECTION } from "@/data/home";

export function FaqSection({
  data = FAQ_SECTION,
}: {
  data?: typeof FAQ_SECTION;
}) {
  const [openId, setOpenId] = useState<string | null>(data.items[0]?.id ?? null);

  return (
    <section id="faq" className="bg-white py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[50px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px]">
            {data.title}
          </h2>
          <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
            {data.subtitle}
          </p>
        </div>

        {/* Accordion Cards */}
        <div className="flex flex-col gap-4">
          {data.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-[8px] border border-[#E2E8F0] bg-white px-6 py-5 transition-colors hover:border-[#CBD5E1]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[26px] tracking-[0] text-[#191B23] sm:text-[20px] sm:leading-[28px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0052CC] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 max-w-[1232px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[20px] tracking-[0] text-[#434654]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
