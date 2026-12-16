import { IMPACT_SECTION } from "@/data/home";

export function ImpactSection({
  data = IMPACT_SECTION,
}: {
  data?: typeof IMPACT_SECTION;
}) {
  return (
    <section id="impact" className="bg-[#F7F9FC] py-14 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="max-w-[401px] font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[24px]">
            {data.title}
          </h2>
          <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
            {data.subtitle}
          </p>
        </div>

        {/* 3 Stacked Case Study Rows */}
        <div className="mt-10 space-y-6 lg:space-y-8">
          {data.rows.map((row) => (
            <div
              key={row.id}
              className="flex flex-col gap-[20px] lg:flex-row lg:items-stretch"
            >
              {/* Left White Feature Card (Narrative + Image) */}
              <article className="flex flex-1 flex-col justify-between gap-6 rounded-[6px] bg-white p-6 sm:px-[40px] sm:py-[50px] md:flex-row md:items-center lg:min-h-[480px]">
                {/* Left Narrative Column */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="max-w-[381px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-normal tracking-[0] text-[#11253E] sm:text-[22px]">
                      {row.title}
                    </h3>
                    <p className="mt-4 max-w-[560px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
                      {row.description}
                    </p>
                  </div>

                  {/* Capability Tag Pills */}
                  <div className="mt-6 flex flex-wrap gap-[10px]">
                    {row.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center justify-center rounded-[3px] bg-[#F7F9FC] p-[10px] font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-none tracking-[0] text-[#1877F2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Vertical Tech / Lifestyle Visual */}
                <div className="shrink-0 overflow-hidden rounded-[6px] bg-slate-900 md:w-[250px] lg:h-[380px] lg:w-[275px]">
                  <img
                    src={row.image}
                    alt={row.imageAlt}
                    loading="lazy"
                    className="h-72 w-full object-cover md:h-full"
                  />
                </div>
              </article>

              {/* Right 2 Stacked Stat Blocks (W: 306) */}
              <div className="flex w-full shrink-0 flex-col justify-between gap-5 sm:flex-row lg:w-[306px] lg:flex-col">
                {row.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-1 flex-col">
                    <div className="flex h-[141px] w-full items-center justify-center rounded-[3px] bg-white px-4">
                      <p
                        className={`font-[family-name:var(--font-poppins)] text-[44px] font-semibold leading-normal tracking-[0] sm:text-[56.67px] ${
                          stat.color === "blue" ? "text-[#1877F2]" : "text-[#E14275]"
                        }`}
                      >
                        {stat.value}
                      </p>
                    </div>
                    <p className="mt-3 font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-normal tracking-[0] text-[#11253E]">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-normal tracking-[0] text-[#536178]">
                      {stat.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
