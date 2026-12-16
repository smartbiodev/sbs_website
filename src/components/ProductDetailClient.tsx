"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  PhoneCall,
  Play,
  X,
} from "lucide-react";
import {
  PRODUCT_COMPARISON,
  PRODUCT_FAQS,
  PRODUCT_FEATURES,
  PRODUCT_GALLERY,
  PRODUCT_HERO,
  PRODUCT_QUICK_SPECS,
  PRODUCT_TECH_SPECS,
  PRODUCT_USE_CASES,
  PRODUCT_VARIANTS,
} from "@/data/product";

export interface ProductPageData {
  hero: typeof PRODUCT_HERO;
  gallery: typeof PRODUCT_GALLERY;
  variants: typeof PRODUCT_VARIANTS;
  quickSpecs: typeof PRODUCT_QUICK_SPECS;
  features: typeof PRODUCT_FEATURES;
  techSpecs: typeof PRODUCT_TECH_SPECS;
  useCases: typeof PRODUCT_USE_CASES;
  faqs: typeof PRODUCT_FAQS;
  comparison: typeof PRODUCT_COMPARISON;
}

const DEFAULT_PRODUCT_PAGE: ProductPageData = {
  hero: PRODUCT_HERO,
  gallery: PRODUCT_GALLERY,
  variants: PRODUCT_VARIANTS,
  quickSpecs: PRODUCT_QUICK_SPECS,
  features: PRODUCT_FEATURES,
  techSpecs: PRODUCT_TECH_SPECS,
  useCases: PRODUCT_USE_CASES,
  faqs: PRODUCT_FAQS,
  comparison: PRODUCT_COMPARISON,
};

export function ProductDetailClient({
  data = DEFAULT_PRODUCT_PAGE,
}: {
  data?: ProductPageData;
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    data.variants[0]?.id ?? PRODUCT_VARIANTS[0].id
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    data.faqs[0]?.id ?? PRODUCT_FAQS[0].id
  );
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModel, setQuoteModel] = useState("eSSL BioKey K90 Pro");
  const [quoteName, setQuoteName] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteQty, setQuoteQty] = useState(5);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const activeImage = data.gallery[activeImageIdx] ?? data.gallery[0];
  const activeVariant =
    data.variants.find((v) => v.id === selectedVariantId) ?? data.variants[0];

  const stepGallery = (dir: -1 | 1) => {
    setActiveImageIdx(
      (prev) => (prev + dir + data.gallery.length) % data.gallery.length
    );
  };

  const openQuoteFor = (modelName: string) => {
    setQuoteModel(modelName);
    setQuoteSubmitted(false);
    setQuoteModalOpen(true);
  };

  const submitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quoteName,
          email: quoteEmail,
          quantity: quoteQty,
          product: quoteModel,
          source: "Product Quote",
        }),
      });
    } catch {
      // still show confirmation in UI
    }
    setQuoteSubmitted(true);
  };

  return (
    <>
      {/* 1. Product Hero Section */}
      <section className="relative overflow-hidden bg-[#0e1128] text-white">
        <img
          src={data.hero.bgImage}
          alt="eSSL BioKey K90 Pro mounted in modern corporate lobby"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070B19]/85 via-[#0B132B]/55 to-transparent"
        />

        <div className="relative mx-auto flex min-h-[420px] max-w-[1440px] items-center px-4 py-12 sm:min-h-[500px] sm:px-6 md:py-20 lg:min-h-[600px] lg:px-[80px] lg:py-[72px]">
          <div className="z-10 max-w-[580px]">
            <span className="inline-flex h-[28px] items-center justify-center rounded-[50px] border border-white/40 bg-white/10 px-5 font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-none text-white backdrop-blur-xs">
              {data.hero.eyebrow}
            </span>

            <h1 className="mt-5 whitespace-pre-line font-[family-name:var(--font-poppins)] text-[34px] font-bold leading-[1.15] tracking-[0] text-white sm:text-[48px] lg:text-[56px]">
              {data.hero.title}
            </h1>

            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-blue-200 sm:text-[18px]">
              {data.hero.subtitle}
            </p>

            <p className="mt-2.5 max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-normal text-slate-200 sm:text-[16px]">
              {data.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openQuoteFor(data.hero.title.replace("\n", " "))}
                className="inline-flex h-[45px] min-w-[180px] cursor-pointer items-center justify-center gap-[10px] rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-[29px] py-[15px] font-[family-name:var(--font-poppins)] text-[13px] font-medium leading-none text-white shadow-lg transition-all hover:from-[#0F65E8] hover:to-[#0034A6]"
              >
                <span>{data.hero.primaryCta}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              </button>

              <a
                href="#tech-specs"
                className="inline-flex h-[45px] items-center justify-center gap-2 rounded-[3px] bg-white px-6 font-[family-name:var(--font-poppins)] text-[13px] font-semibold leading-none text-[#0B1B2F] shadow-lg transition-colors hover:bg-slate-100"
              >
                <Download className="h-4 w-4 text-[#0052CC]" />
                <span>{data.hero.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Build Smarter Security Infrastructure (Overview & Gallery) */}
      <section className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-[50px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Build Smarter Security
              <br />
              Infrastructure
            </h2>
            <p className="max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Discover a smart biometric solution designed to simplify workforce management and strengthen everyday workplace security.
            </p>
          </div>

          <div className="flex flex-col gap-[25px] lg:flex-row lg:items-stretch">
            {/* Left Gallery Card (W: 722.48, H: 620.16, Radius: 6.26, Gap: 20) */}
            <div className="flex flex-col gap-[20px] overflow-hidden rounded-[6.26px] border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_16px_rgba(11,27,47,0.04)] lg:h-[620.16px] lg:w-[722.48px] lg:shrink-0">
              <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[6px] bg-[#F6F8FB] p-6">
                <button
                  type="button"
                  onClick={() => stepGallery(-1)}
                  aria-label="Previous product angle"
                  className="absolute left-4 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-xs transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <img
                  src={activeImage.image}
                  alt={activeImage.label}
                  className="max-h-[320px] max-w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => stepGallery(1)}
                  aria-label="Next product angle"
                  className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#DCE8FF] text-[#0052CC] shadow-xs transition-colors hover:bg-[#C6DAFF]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* 2x2 Thumbnail Selector Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.gallery.map((item, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`flex cursor-pointer items-center gap-3 rounded-[6px] border bg-[#F7F9FC] p-2.5 text-left transition-all ${
                        isActive
                          ? "border-[#0052CC] ring-1 ring-[#0052CC]"
                          : "border-[#E2E8F0] hover:border-slate-300"
                      }`}
                    >
                      <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded bg-white p-1">
                        <img
                          src={item.image}
                          alt={item.label}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span className="font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Details Card (W: 532.46, H: 620.16, Padding: 34.93, Gap: 26.2, Radius: 6.26) */}
            <div className="flex flex-1 flex-col justify-between gap-[20px] rounded-[6.26px] border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_16px_rgba(11,27,47,0.04)] sm:p-[34.93px] lg:h-[620.16px] lg:w-[532.46px]">
              <div className="flex flex-col gap-[20px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#0052CC]">
                    SKU: {activeVariant.sku}
                  </span>
                  <span className="rounded-full bg-[#0041B8] px-3.5 py-1 font-[family-name:var(--font-poppins)] text-[11px] font-semibold text-white">
                    In Stock
                  </span>
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-tight text-[#11253E] sm:text-[24px]">
                    eSSL BioKey K90 Pro
                  </h3>
                  <div className="mt-2.5 flex flex-wrap items-baseline gap-2 sm:gap-3">
                    <span className="font-[family-name:var(--font-poppins)] text-[26px] font-semibold text-[#11253E] sm:text-[28px]">
                      {activeVariant.price}
                    </span>
                    <span className="font-[family-name:var(--font-poppins)] text-[12px] text-[#536178] sm:text-[13px]">
                      MSRP per unit • Volume pricing available
                    </span>
                  </div>
                </div>

                {/* 2x2 Quick Spec Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {data.quickSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-[6px] bg-[#F7F9FC] px-4 py-3"
                    >
                      <p className="font-[family-name:var(--font-poppins)] text-[11px] font-medium text-[#536178]">
                        {spec.label}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#11253E]">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Card Module Option */}
                <div>
                  <p className="font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#11253E]">
                    Card Module Option
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {data.variants.map((variant) => {
                      const isSelected = variant.id === selectedVariantId;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`cursor-pointer rounded-[4px] border px-4 py-2 font-[family-name:var(--font-poppins)] text-[12px] font-medium transition-colors ${
                            isSelected
                              ? "border-[#0041B8] bg-[#0041B8] text-white"
                              : "border-[#CBD5E1] bg-[#F7F9FC] text-[#11253E] hover:border-slate-400"
                          }`}
                        >
                          {variant.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    openQuoteFor(`eSSL BioKey K90 Pro (${activeVariant.name})`)
                  }
                  className="flex h-[45px] w-full cursor-pointer items-center justify-center rounded-[4px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white shadow-sm transition-all hover:from-[#0F65E8] hover:to-[#0034A6]"
                >
                  Request Dealer Quote
                </button>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <a
                    href="#compare-models"
                    className="flex h-[40px] items-center justify-center gap-2 rounded-[4px] bg-[#DCE8FF] font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#003EC3] transition-colors hover:bg-[#C6DAFF]"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    <span>Compare</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openQuoteFor("eSSL BioKey K90 Pro — Sales Inquiry")}
                    className="flex h-[40px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-[#F7F9FC] font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E] transition-colors hover:bg-slate-100"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Contact Sales</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Smart Technology, Seamless Security */}
      <section className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Smart Technology, Seamless Security
            </h2>
            <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Engineered for continuous reliability, fast authentication, and zero-trust enterprise security.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {data.features.map((feat) => (
              <article
                key={feat.id}
                className="rounded-[6px] border border-[#E2E8F0] bg-white p-6 sm:p-7"
              >
                <img
                  src={feat.icon}
                  alt={feat.title}
                  className="h-11 w-11 object-contain"
                />
                <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-[18px] font-semibold text-[#11253E]">
                  {feat.title}
                </h3>
                <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[1.6] text-[#536178]">
                  {feat.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engineered for Modern Security (Tech Specs Table) */}
      <section id="tech-specs" className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Engineered for Modern Security
            </h2>
            <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Hardware specifications built for high-traffic corporate offices, factories, and campuses.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[6px] border border-[#E2E8F0]">
            {data.techSpecs.map((row, idx) => (
              <div
                key={row.label}
                className={`grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center ${
                  idx % 2 === 0 ? "bg-[#F7F9FC]" : "bg-white"
                }`}
              >
                <div className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#11253E] sm:col-span-4">
                  {row.label}
                </div>
                <div className="font-[family-name:var(--font-poppins)] text-[14px] font-normal text-[#536178] sm:col-span-8">
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Product Video Banner */}
      <section className="bg-white pb-14 sm:pb-16 lg:pb-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            aria-label="Play eSSL BioKey K90 Pro overview video"
            className="group relative block aspect-[1280/670] w-full cursor-pointer overflow-hidden rounded-[12px] bg-[#062218] shadow-xl lg:h-[670px]"
          >
            <img
              src="/images/products/video-banner.png"
              alt="Introducing eSSL BioKey K90 Pro"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </button>
        </div>
      </section>

      {/* 6. More Than Just Attendance */}
      <section className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              More Than Just Attendance
            </h2>
            <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Unify physical door control, anti-spoofing AI, and cloud workforce analytics in one terminal.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.useCases.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white"
              >
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold text-[#11253E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14px] leading-[1.6] text-[#536178]">
                    {item.description}
                  </p>
                </div>
                <div className="h-[210px] w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Product Specifications & Comparison */}
      <section id="compare-models" className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Product Specifications &amp; Comparison
            </h2>
            <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Compare biometric terminals side-by-side to select the right hardware for your facility.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[8px] border border-[#E2E8F0]">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F7F9FC]">
                  <th className="w-[22%] p-5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#536178]">
                    Specification
                  </th>
                  {data.comparison.models.map((model) => (
                    <th key={model.id} className="w-[26%] p-5 align-top">
                      <div className="flex h-28 items-center justify-center rounded-[6px] bg-white p-3">
                        <img
                          src={model.image}
                          alt={model.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <p className="mt-3 font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#11253E]">
                        {model.name}
                      </p>
                      <p className="font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#536178]">
                        {model.subtitle}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] font-[family-name:var(--font-poppins)] text-[14px]">
                {[
                  { label: "Starting Price", key: "price" as const },
                  { label: "Sensor Technology", key: "sensor" as const },
                  { label: "User Capacity", key: "capacity" as const },
                  { label: "Verification Speed", key: "speed" as const },
                  { label: "Connectivity", key: "connectivity" as const },
                  { label: "Power Supply", key: "power" as const },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-[#F7F9FC]/60">
                    <td className="px-5 py-3.5 font-semibold text-[#11253E]">
                      {row.label}
                    </td>
                    {data.comparison.models.map((model) => (
                      <td key={model.id} className="px-5 py-3.5 text-[#536178]">
                        {model[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-[#F7F9FC]">
                  <td className="px-5 py-4" />
                  {data.comparison.models.map((model) => (
                    <td key={model.id} className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => openQuoteFor(model.name)}
                        className="inline-flex h-[38px] cursor-pointer items-center justify-center rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-5 font-[family-name:var(--font-poppins)] text-[12px] font-medium text-white transition-all hover:from-[#0F65E8] hover:to-[#0034A6]"
                      >
                        Request Quote
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions (2-Column Horizontal: W 341 + Gap 231) */}
      <section id="faq" className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-[231px] lg:px-[80px]">
          <h2 className="shrink-0 font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px] lg:w-[341px]">
            Frequently Asked Questions
          </h2>

          <div className="flex-1 space-y-6">
            {data.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-normal text-[#11253E] sm:text-[16px]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0B1B2F] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[1.6] text-[#536178]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Request Modal */}
      {quoteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request Product Quote"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setQuoteModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>

            {quoteSubmitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#11253E]">
                  Quote Request Received
                </h3>
                <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14px] text-[#536178]">
                  Our security specialists will send pricing and datasheet details for{" "}
                  <span className="font-semibold text-[#11253E]">{quoteModel}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(false)}
                  className="mt-5 h-[40px] cursor-pointer rounded-[3px] bg-[#0052CC] px-6 text-[13px] font-medium text-white hover:bg-[#0041A8]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitQuote} className="space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#11253E]">
                    Request a Quote
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-poppins)] text-[13px] text-[#536178]">
                    Product: <span className="font-medium text-[#0052CC]">{quoteModel}</span>
                  </p>
                </div>

                <div>
                  <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 text-[14px] outline-none focus:border-[#0052CC]"
                  />
                </div>

                <div>
                  <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 text-[14px] outline-none focus:border-[#0052CC]"
                  />
                </div>

                <div>
                  <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                    Estimated Quantity
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={quoteQty}
                    onChange={(e) => setQuoteQty(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 text-[14px] outline-none focus:border-[#0052CC]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-[44px] w-full cursor-pointer rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white shadow-sm hover:from-[#0F65E8] hover:to-[#0034A6]"
                >
                  Submit Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Video Preview Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product Video Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-950 p-8 text-center text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <Play className="mx-auto h-12 w-12 text-blue-400" />
            <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-[22px] font-semibold">
              Introducing eSSL BioKey K90 Pro
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
              High-speed biometric access control with 3D infrared liveness detection and real-time cloud synchronization.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
