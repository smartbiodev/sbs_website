import { BentoGrid } from "@/components/BentoGrid";
import { BottomCta } from "@/components/BottomCta";
import { FaqSection } from "@/components/FaqSection";
import { FeaturedDevicesCarousel } from "@/components/FeaturedDevicesCarousel";
import { HeroSection } from "@/components/HeroSection";
import { ImpactSection } from "@/components/ImpactSection";
import { NewsSection } from "@/components/NewsSection";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { VideoBanner } from "@/components/VideoBanner";
import { getAllSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const cms = getAllSiteContent();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cms.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: cms.site.brandName,
    url: "https://example.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main>
        <HeroSection data={cms.hero} partners={cms.partners} />
        <ShowcaseCarousel data={cms.showcase} />
        <FeaturedDevicesCarousel data={cms.devices} />
        <VideoBanner data={cms.video} />
        <ImpactSection data={cms.impact} />
        <TestimonialsCarousel data={cms.testimonials} />
        <BentoGrid data={cms.bento} />
        <NewsSection data={cms.news} />
        <FaqSection data={cms.faq} />
        <BottomCta data={cms.bottomCta} />
      </main>
    </>
  );
}
