import type { Metadata } from "next";
import { BentoGrid } from "@/components/BentoGrid";
import { BottomCta } from "@/components/BottomCta";
import { SolutionsClient } from "@/components/SolutionsClient";
import { getAllSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore Security Solutions | SBS Smart Biosecure Systems",
  description:
    "Explore biometric systems, smart locks, access control, and AI CCTV hardware engineered for modern workplaces and enterprises.",
};

export default function SolutionsPage() {
  const cms = getAllSiteContent();

  return (
    <main>
      <SolutionsClient
        showcase={cms.showcase}
        devices={cms.devices}
        productPage={cms.productPage}
      />
      <BentoGrid data={cms.bento} />
      <BottomCta data={cms.bottomCta} />
    </main>
  );
}
