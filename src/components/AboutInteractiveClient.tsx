"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Cpu,
  Eye,
  Layers,
  Lock,
  ShieldCheck,
  Target,
} from "lucide-react";

const ABOUT_STATS = [
  {
    value: "1.2M+",
    label: "Terminals Deployed",
    description: "Operating across 42 countries in commercial and industrial sites.",
  },
  {
    value: "4,200+",
    label: "Enterprise Clients",
    description: "Trusted by Fortune 500 campuses, hospitals, and logistics hubs.",
  },
  {
    value: "99.98%",
    label: "Uptime SLA",
    description: "Offline-first local matching keeps doors operational during outages.",
  },
  {
    value: "18",
    label: "Biometric Patents",
    description: "In-house R&D across 3D IR liveness and optical sensors.",
  },
];

const MANUFACTURING_CARDS = [
  {
    id: "rnd",
    title: "In-House R&D Lab",
    description:
      "Dedicated optics and neural-matching teams developing anti-spoofing firmware.",
    detail:
      "Custom structured-light IR emitters, neural NPU quantization, and sub-300ms liveness pipelines built in-house.",
    icon: Cpu,
  },
  {
    id: "chassis",
    title: "Precision Chassis",
    description:
      "CNC-milled aluminum and 316L stainless steel tested to IP67 and IK08 ratings.",
    detail:
      "Salt-spray, thermal-shock (-20°C to +60°C), and vandal-resistance tested for indoor and outdoor perimeter doors.",
    icon: Layers,
  },
  {
    id: "privacy",
    title: "Privacy by Design",
    description:
      "AES-256 encrypted biometric templates with zero raw-image retention on device.",
    detail:
      "Irreversible 512-byte mathematical template hashes align with GDPR, DPDP, and enterprise privacy audits.",
    icon: ShieldCheck,
  },
  {
    id: "firmware",
    title: "Zero-Trust Firmware",
    description:
      "Signed OTA updates, hardware secure elements, and encrypted OSDP v2 channels.",
    detail:
      "Hardware-backed cryptographic keys protect every reader-to-controller RS-485 and TCP/IP session.",
    icon: Lock,
  },
];

const JOURNEY_TIMELINE = [
  {
    year: "2012",
    title: "San Francisco Founding",
    description:
      "Launched our first PoE network door controller and optical fingerprint reader.",
    milestone:
      "Established our hardware engineering lab and shipped the first 5,000 PoE+ single-door IP controllers.",
  },
  {
    year: "2016",
    title: "Optical R&D Expansion",
    description:
      "Opened dedicated biometric optics lab and introduced dual-IR anti-spoofing sensors.",
    milestone:
      "Patented dual-spectrum infrared liveness detection, cutting photo and mask spoofing rates below 0.01%.",
  },
  {
    year: "2021",
    title: "Speed Gate & Barrier Line",
    description:
      "Expanded into 316L stainless steel optical turnstiles and low-power vehicle barriers.",
    milestone:
      "Unified pedestrian turnstiles and vehicle boom barriers under one cloud access management platform.",
  },
  {
    year: "2026",
    title: "3D IR & Global Scale",
    description:
      "Surpassed 1.2M active terminals with sub-0.3s 3D facial and palm-vein matching.",
    milestone:
      "Serving 4,200+ enterprise clients across 42 countries with regional dispatch hubs in SF, Frankfurt, and Singapore.",
  },
];

const CERTIFICATIONS = [
  {
    title: "ISO/IEC 27001 & GDPR",
    description:
      "Audited information security controls and zero-image biometric template storage.",
    icon: ShieldCheck,
  },
  {
    title: "UL 294, CE & FCC",
    description:
      "Certified for commercial life-safety integration and electromagnetic safety.",
    icon: Award,
  },
  {
    title: "SIA OSDP v2 Verified",
    description:
      "AES-128 supervised bidirectional reader-to-controller communications.",
    icon: Lock,
  },
];

export function AboutInteractiveClient() {
  const [selectedMfgId, setSelectedMfgId] = useState<string>(
    MANUFACTURING_CARDS[0].id
  );
  const [selectedYear, setSelectedYear] = useState<string>(
    JOURNEY_TIMELINE[3].year
  );
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const activeMfg =
    MANUFACTURING_CARDS.find((m) => m.id === selectedMfgId) ??
    MANUFACTURING_CARDS[0];
  const activeJourney =
    JOURNEY_TIMELINE.find((j) => j.year === selectedYear) ??
    JOURNEY_TIMELINE[0];

  return (
    <main>
      {/* 1. About Hero */}
      <section className="relative overflow-hidden bg-[#061A52] text-white">
        <img
          src="/images/about-hero.jpg"
          alt="Engineering physical security without friction"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041D6B]/75 via-[#08309A]/30 to-transparent"
        />

        <div className="relative mx-auto flex min-h-[420px] max-w-[1440px] items-center px-4 py-14 sm:min-h-[480px] sm:px-6 lg:min-h-[520px] lg:px-[80px] lg:py-24">
          <div className="max-w-[600px]">
            <h1 className="font-[family-name:var(--font-poppins)] text-[34px] font-bold leading-[1.15] tracking-[0] text-white sm:text-[48px] lg:text-[54px]">
              Engineering
              <br />
              Physical Security
              <br />
              Without Friction
            </h1>
            <p className="mt-5 max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[1.6] text-blue-100 sm:text-[16px]">
              SBS Smart Biosecure designs and manufactures biometric access terminals, optical turnstiles, and encrypted IP controllers for commercial campuses, data centers, and transit hubs worldwide.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/solutions"
                className="inline-flex h-[42px] items-center justify-center rounded-[4px] bg-white px-5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0B1B2F] shadow-md transition-colors hover:bg-blue-50"
              >
                Explore Solutions
              </Link>
              <Link
                href="/products"
                className="inline-flex h-[42px] items-center justify-center rounded-[4px] border border-white/60 px-5 font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white transition-colors hover:bg-white/10"
              >
                View Flagship Hardware
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Build Smarter Security Infrastructure (4 Stats) */}
      <section className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Build Smarter Security
              <br />
              Infrastructure
            </h2>
            <p className="max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              AI-powered biometric and smart access solutions designed to secure workplaces, offices, and enterprises with advanced technology.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0041B8]/40 hover:shadow-sm"
              >
                <p className="font-[family-name:var(--font-poppins)] text-[32px] font-semibold leading-none text-[#1877F2]">
                  {stat.value}
                </p>
                <p className="mt-3 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#11253E]">
                  {stat.label}
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.55] text-[#536178]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Engineering & Manufacturing (Interactive) */}
      <section className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Engineering &amp; Manufacturing
            </h2>
            <p className="max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Click any capability card to inspect our hardware engineering standards.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MANUFACTURING_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = selectedMfgId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedMfgId(card.id)}
                  className={`cursor-pointer rounded-[6px] border bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? "border-[#0041B8] ring-2 ring-[#0041B8]/15"
                      : "border-[#E2E8F0] hover:border-slate-300"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0041B8] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#11253E]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.6] text-[#536178]">
                    {card.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[6px] border border-[#0041B8]/25 bg-white p-5">
            <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-wider text-[#0041B8]">
              {activeMfg.title} — Technical Detail
            </p>
            <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[14px] text-[#11253E]">
              {activeMfg.detail}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Milestones & Scale (Vision & Mission) */}
      <section className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
            Milestones &amp; Scale
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-[8px] border border-[#E2E8F0] bg-[#F7F9FC] p-7 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0041B8] text-white">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#11253E]">
                Our Vision
              </h3>
              <p className="mt-3 font-[family-name:var(--font-poppins)] text-[14px] leading-[1.65] text-[#536178]">
                To set the global benchmark for frictionless, privacy-first physical access—where every doorway, turnstile, and perimeter gate verifies identity in milliseconds without compromising user data or architectural design.
              </p>
            </article>

            <article className="rounded-[8px] border border-[#E2E8F0] bg-[#F7F9FC] p-7 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0041B8] text-white">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#11253E]">
                Our Mission
              </h3>
              <p className="mt-3 font-[family-name:var(--font-poppins)] text-[14px] leading-[1.65] text-[#536178]">
                To engineer offline-first biometric terminals, 316L stainless steel optical barriers, and encrypted OSDP v2 controllers that give enterprises and certified integrators 99.98% uptime across every climate and site scale.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Our Journey (Interactive 4-Card Timeline) */}
      <section className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <p className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#0052CC]">
            Our Journey
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
            Fourteen Years of Hardware Precision
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_TIMELINE.map((item) => {
              const isSelected = selectedYear === item.year;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setSelectedYear(item.year)}
                  className={`cursor-pointer rounded-[6px] border bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? "border-[#0041B8] ring-2 ring-[#0041B8]/15"
                      : "border-[#E2E8F0] hover:border-slate-300"
                  }`}
                >
                  <span className="font-mono text-[12px] font-semibold text-[#0052CC]">
                    {item.year}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#11253E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.6] text-[#536178]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-[6px] border border-[#0041B8]/25 bg-white p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0041B8]" />
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1B2F]">
                {activeJourney.year} — {activeJourney.title}
              </p>
              <p className="mt-1 font-[family-name:var(--font-poppins)] text-[13px] text-[#536178]">
                {activeJourney.milestone}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Certifications & Compliance */}
      <section className="bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal text-[#0B1B2F] sm:text-[24px]">
              Certifications &amp; Compliance
            </h2>
            <p className="max-w-[520px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal text-[#536178] sm:text-[16px]">
              Independently audited for enterprise security, electromagnetic safety, and data privacy.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => {
              const Icon = cert.icon;
              const isSelected = selectedCert === cert.title;
              return (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() =>
                    setSelectedCert(isSelected ? null : cert.title)
                  }
                  className={`flex cursor-pointer items-start gap-4 rounded-[6px] border bg-[#F7F9FC] p-6 text-left transition-all ${
                    isSelected
                      ? "border-[#0041B8] ring-2 ring-[#0041B8]/15"
                      : "border-[#E2E8F0] hover:border-slate-300"
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0041B8] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#11253E]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.6] text-[#536178]">
                      {cert.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Regional Engineering CTA Banner */}
      <section className="bg-white pb-16 pt-2">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[10px] bg-gradient-to-r from-[#1472FF] via-[#0B57D0] to-[#003EC3] px-8 py-10 text-white shadow-lg sm:px-12 sm:py-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-white sm:text-[24px]">
                San Francisco • Frankfurt • Singapore
              </h2>
              <p className="mt-2 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.6] text-blue-100 sm:text-[14px]">
                Regional engineering centers and logistics depots ensure 24-hour hardware dispatch and certified partner support worldwide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex h-[42px] items-center justify-center rounded-[4px] border border-white/60 px-5 font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white transition-colors hover:bg-white/10"
              >
                Find a Dealer
              </Link>
              <Link
                href="/#contact"
                className="inline-flex h-[42px] items-center justify-center rounded-[4px] bg-white px-6 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0B1B2F] shadow-sm transition-colors hover:bg-blue-50"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
