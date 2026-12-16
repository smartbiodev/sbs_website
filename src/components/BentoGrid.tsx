import { BENTO_SECTION } from "@/data/home";

export function BentoGrid({
  data = BENTO_SECTION,
}: {
  data?: typeof BENTO_SECTION;
}) {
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
                className={`relative flex min-h-[280px] items-end justify-center overflow-hidden ${card.bgClass} ${card.radiusClass ?? "rounded-2xl"} lg:h-[364px]`}
              >
                <img
                  src={card.image}
                  alt="Smart mobile security management"
                  loading="lazy"
                  className="h-full w-full object-cover object-bottom"
                />
              </div>
            ) : (
              <article
                key={card.id}
                className={`flex min-h-[280px] flex-col justify-start overflow-hidden ${card.bgClass} ${card.radiusClass ?? "rounded-2xl"} px-7 py-8 sm:px-[38px] sm:py-[44px] lg:h-[364px]`}
              >
                <h3 className="max-w-[240px] whitespace-pre-line font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-normal tracking-[0] text-[#11253E] sm:text-[22px]">
                  {card.title}
                </h3>
                <p className="mt-5 max-w-[336px] font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-normal tracking-[0] text-[#536178] sm:text-[16px]">
                  {card.description}
                </p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
