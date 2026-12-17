"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck } from "lucide-react";
import type { CmsContent } from "@/lib/db";

const SOLUTION_FILTERS = [
  "All Solutions",
  "BIOMETRIC SYSTEMS",
  "SMART LOCKS",
  "ACCESS CONTROL",
  "AI CCTV",
] as const;

export function SolutionsClient({
  showcase,
  devices,
  productPage,
}: {
  showcase: CmsContent["showcase"];
  devices: CmsContent["devices"];
  productPage: CmsContent["productPage"];
}) {
  const [activeFilter, setActiveFilter] =
    useState<(typeof SOLUTION_FILTERS)[number]>("All Solutions");

  const productCards = [
    {
      id: "biokey-k90-pro",
      category: "BIOMETRIC SYSTEMS",
      name: productPage.hero.title.replace("\n", " "),
      description: productPage.hero.description,
      image: productPage.gallery[0]?.image ?? "/images/device-mb20vl.png",
      price: productPage.variants[0]?.price ?? "$540",
      badge: "Flagship Terminal",
      href: "/products",
    },
    ...devices.devices.map((d, idx) => ({
      id: d.id,
      category:
        idx === 0
          ? "BIOMETRIC SYSTEMS"
          : idx === 1
          ? "ACCESS CONTROL"
          : "SMART LOCKS",
      name: d.name,
      description: d.description.replace("\n", " "),
      image: d.image,
      price:
        productPage.comparison.models.find((m) =>
          m.name.toLowerCase().includes(d.name.toLowerCase())
        )?.price ?? "Enterprise Quote",
      badge: "In Stock",
      href: d.href || "/products",
    })),
  ];

  const filteredProducts =
    activeFilter === "All Solutions"
      ? productCards
      : productCards.filter((p) => p.category === activeFilter);

  return (
    <>
      {/* 1. Solutions Hero */}
      <section className="relative overflow-hidden bg-[#0e1128] text-white">
        <img
          src="/images/hero-bg.jpg"
          alt="Enterprise Smart Security Solutions"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070B19]/90 via-[#0B132B]/70 to-[#0B132B]/40"
        />

        <div className="relative mx-auto flex min-h-[380px] max-w-[1440px] items-center px-4 py-14 sm:px-6 lg:min-h-[440px] lg:px-[80px] lg:py-20">
          <div className="max-w-[640px]">
            <span className="inline-flex h-[28px] items-center justify-center rounded-[50px] border border-white/40 bg-white/10 px-5 font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-none text-white backdrop-blur-xs">
              Enterprise Security Architecture
            </span>
            <h1 className="mt-5 whitespace-pre-line font-[family-name:var(--font-poppins)] text-[34px] font-bold leading-[1.15] text-white sm:text-[46px] lg:text-[52px]">
              {showcase.title}
            </h1>
            <p className="mt-4 max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] leading-[1.6] text-slate-200 sm:text-[16px]">
              {showcase.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#explore-products"
                className="inline-flex h-[45px] min-w-[180px] items-center justify-center gap-2 rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-6 font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white shadow-lg transition-all hover:from-[#0F65E8] hover:to-[#0034A6]"
              >
                <span>Browse Hardware</span>
                <ChevronRight className="h-4 w-4" />
              </a>
              <Link
                href="/products"
                className="inline-flex h-[45px] items-center justify-center rounded-[3px] bg-white px-6 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0B1B2F] shadow-lg transition-colors hover:bg-slate-100"
              >
                View Flagship Terminal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Solution Categories Strip */}
      <section className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-[#0B1B2F] sm:text-[24px]">
              Security Solution Categories
            </h2>
            <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium text-[#536178] sm:text-[16px]">
              Select a category to filter compatible biometric terminals, smart locks, and controllers.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {showcase.cards.map((card) => {
              const isSelected = activeFilter === card.title;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(
                      SOLUTION_FILTERS.includes(
                        card.title as (typeof SOLUTION_FILTERS)[number]
                      )
                        ? (card.title as (typeof SOLUTION_FILTERS)[number])
                        : "All Solutions"
                    );
                    document
                      .getElementById("explore-products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`group relative flex aspect-[331/400] cursor-pointer flex-col justify-end overflow-hidden rounded-[12px] bg-gradient-to-b ${card.bgClass} text-left shadow-md transition-all duration-300 hover:-translate-y-1 ${
                    isSelected ? "ring-4 ring-[#0052CC]" : ""
                  }`}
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
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Explore Solution Products Section */}
      <section
        id="explore-products"
        className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-[#0B1B2F] sm:text-[24px]">
                Recommended Products for Your Infrastructure
              </h2>
              <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[14px] text-[#536178]">
                Click any device to inspect technical specifications, compare models, or request a quote.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
              {SOLUTION_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 font-[family-name:var(--font-poppins)] text-[12px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#0041B8] text-white"
                        : "border border-[#CBD5E1] bg-white text-[#11253E] hover:border-[#0041B8]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-[8px] border border-[#E2E8F0] bg-white p-10 text-center">
              <ShieldCheck className="mx-auto h-10 w-10 text-[#0041B8]" />
              <p className="mt-3 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#11253E]">
                Custom {activeFilter} Packages Available
              </p>
              <p className="mt-1 font-[family-name:var(--font-poppins)] text-[13px] text-[#536178]">
                View all security hardware or contact our solutions team via WhatsApp for a tailored deployment quote.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("All Solutions")}
                className="mt-4 cursor-pointer rounded-[4px] bg-[#0041B8] px-5 py-2 text-[12px] font-medium text-white"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white p-[5px] shadow-[3px_4px_16px_0px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[3px_6px_22px_0px_rgba(0,0,0,0.09)]"
                >
                  <div>
                    <div className="relative flex h-[220px] items-center justify-center overflow-hidden bg-[#F6F8FB] p-6">
                      <span className="absolute left-3 top-3 rounded-[3px] bg-[#DCE8FF] px-2.5 py-1 font-[family-name:var(--font-poppins)] text-[10px] font-semibold text-[#0041B8]">
                        {item.badge}
                      </span>
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="px-5 pt-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold text-[#11253E]">
                          {item.name}
                        </h3>
                        <span className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0041B8]">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.6] text-[#536178]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 px-5 py-4">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Ready to Deploy
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#0041B8] hover:underline"
                    >
                      <span>View Product</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
