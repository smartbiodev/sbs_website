import Link from "next/link";
import { NEWS_SECTION } from "@/data/home";

export function NewsSection({
  data = NEWS_SECTION,
}: {
  data?: typeof NEWS_SECTION;
}) {
  return (
    <section id="resources" className="bg-[#EBF1F4] py-14 sm:py-16 lg:py-[72px]">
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

        {/* Horizontal Scroll on Mobile/Tablet + 3-Col Grid on Desktop */}
        <div className="custom-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth md:grid md:grid-cols-3 md:gap-[30px] md:overflow-visible md:pb-0">
          {data.articles.map((article) => (
            <article
              key={article.id}
              className="group flex w-[290px] shrink-0 snap-start flex-col justify-between gap-[30px] overflow-hidden bg-white shadow-[0_2px_12px_rgba(11,27,47,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(11,27,47,0.08)] sm:w-[340px] md:w-auto lg:min-h-[542px]"
            >
              {/* Image (W: Fill, H: 311, Corner radius: 0) */}
              <div className="h-[240px] w-full overflow-hidden bg-slate-200 sm:h-[280px] lg:h-[311px]">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between">
                <div className="px-[24px]">
                  {/* Meta Row (H: 18, Space-between) */}
                  <div className="flex min-h-[18px] items-center justify-between gap-2">
                    <span className="text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#003FB1]">
                      {article.category}
                    </span>
                    <span className="font-mono text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#434654]">
                      {article.date}
                    </span>
                  </div>

                  {/* Title (SemiBold 20 / 28, #191B23) */}
                  <h3 className="mt-3 text-[20px] font-semibold leading-[28px] tracking-[0] text-[#191B23]">
                    {article.title}
                  </h3>

                  {/* Excerpt (Regular 14 / 20, #434654) */}
                  <p className="mt-2.5 text-[14px] font-normal leading-[20px] tracking-[0] text-[#434654]">
                    {article.excerpt}
                  </p>
                </div>

                {/* Footer Row (H: 57, Padding: 24/12/24/24, Space-between) */}
                <div className="mt-6 flex min-h-[57px] items-center justify-between border-t border-slate-100 px-[24px] pb-[24px] pt-[12px]">
                  <Link
                    href={article.href}
                    className="text-[14px] font-medium text-[#003FB1] hover:underline"
                  >
                    {article.tag}
                  </Link>
                  <span className="font-mono text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#434654]">
                    {article.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Blue Button */}
        <div className="flex justify-center">
          <Link
            href="/blogs"
            className="inline-flex h-[45px] min-w-[180px] items-center justify-center gap-[10px] overflow-hidden rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-[29px] py-[15px] font-[family-name:var(--font-poppins)] text-[13px] font-medium leading-none text-white shadow-sm transition-all hover:from-[#0F65E8] hover:to-[#0034A6]"
          >
            {data.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
