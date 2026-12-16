import { BOTTOM_CTA } from "@/data/home";

export function BottomCta({
  data = BOTTOM_CTA,
}: {
  data?: typeof BOTTOM_CTA;
}) {
  return (
    <section id="contact" className="bg-white pb-16 pt-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#0b57d0] via-[#0648b3] to-[#003185] px-8 py-10 text-white shadow-lg sm:px-12 sm:py-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {data.title}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-blue-100 sm:text-sm">
              {data.subtitle}
            </p>
          </div>

          <a
            href={data.ctaHref}
            target={data.ctaHref.startsWith("http") ? "_blank" : undefined}
            rel={data.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className="shrink-0 rounded-md bg-white px-6 py-3 font-[family-name:var(--font-poppins)] text-xs font-semibold text-[#0b57d0] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-blue-50 sm:text-sm"
          >
            {data.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
