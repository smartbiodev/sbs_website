import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { HERO_DATA, PARTNER_LOGOS } from "@/data/home";

export function HeroSection({
  data = HERO_DATA,
  partners = PARTNER_LOGOS,
}: {
  data?: typeof HERO_DATA;
  partners?: typeof PARTNER_LOGOS;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0e1128] text-white">
        {/* Exact Hero Background Image */}
        <img
          src="/images/hero-bg.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 md:py-18 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:py-20">
          {/* Left Copy Column */}
          <div className="z-10 lg:col-span-6">
            <span className="inline-flex h-[28px] items-center justify-center gap-[10px] rounded-[50px] border border-white/50 bg-white/5 px-[20px] py-[5px] font-[family-name:var(--font-poppins)] text-[11px] font-medium leading-none tracking-[0] text-white backdrop-blur-xs sm:px-[25px] sm:text-[12px]">
              {data.eyebrow}
            </span>

            <h1 className="mt-4 w-full max-w-[546px] font-[family-name:var(--font-poppins)] text-[32px] font-bold leading-[1.15] tracking-[0] text-[#FFFFFF] sm:mt-5 sm:text-[48px] sm:leading-normal lg:text-[58.63px]">
              {data.title}
            </h1>

            <p className="mt-2.5 w-full max-w-[424px] font-[family-name:var(--font-poppins)] text-[14px] font-medium leading-[1.6] tracking-[0] text-[#FFFFFF] sm:mt-0 sm:text-[16px] sm:leading-normal">
              {data.subtitle}
            </p>

            <div className="mt-6 sm:mt-[28px]">
              <Link
                href={data.ctaHref}
                className="inline-flex h-[45px] w-full items-center justify-center gap-[10px] overflow-hidden rounded-[3px] bg-white px-[29px] py-[15px] font-[family-name:var(--font-poppins)] text-[13px] font-semibold leading-none tracking-[0] text-[#0B1B2F] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-slate-100 sm:w-auto sm:min-w-[180px]"
              >
                <span>{data.ctaLabel}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Right Smart Locks + Floating Cards Composition */}
          <div className="relative mx-auto flex min-h-[270px] w-full max-w-[560px] items-center justify-center sm:min-h-[410px] lg:col-span-6 lg:max-w-none">
            {/* Floating Score Gauge Card (Top-left) */}
            <img
              src="/images/hero-score-card.png"
              alt="Security Score 73"
              className="animate-hero-float-card-a absolute left-1 top-1 z-20 w-24 rounded-xl shadow-2xl sm:left-4 sm:top-1 sm:w-44 lg:left-2"
            />

            {/* Dual eSSL Smart Door Locks */}
            <img
              src="/images/hero-locks.png"
              alt="eSSL Biometric Smart Door Locks"
              width={533}
              height={493}
              fetchPriority="high"
              className="animate-hero-float relative z-10 mt-8 aspect-[533/493] w-[220px] max-w-full object-contain drop-shadow-[0_24px_35px_rgba(0,0,0,0.55)] sm:mt-12 sm:w-[390px] lg:w-full lg:max-w-[533px] xl:h-[493px] xl:w-[533px]"
            />

            {/* Floating Profile Access Card (Top-right) */}
            <img
              src="/images/hero-profile-card.png"
              alt="Jay Vaughn Manager Access Card"
              className="animate-hero-float-card-b absolute right-1 top-8 z-20 w-28 rounded-xl shadow-2xl sm:right-0 sm:top-12 sm:w-48"
            />
          </div>
        </div>
      </section>

      {/* Partner / Client Logo Scrolling Marquee */}
      <div className="group relative overflow-hidden border-b border-slate-100 bg-white py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
            >
              {partners.map((partner) => (
                <div
                  key={`${dupIdx}-${partner.name}`}
                  className="flex h-8 shrink-0 items-center justify-center transition-transform duration-200 hover:scale-105"
                >
                  <img
                    src={partner.image}
                    alt={dupIdx === 0 ? partner.name : ""}
                    width={partner.width}
                    height={partner.height}
                    style={{
                      width: `${partner.width}px`,
                      height: `${partner.height}px`,
                    }}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
