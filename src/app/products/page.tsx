import type { Metadata } from "next";
import { BottomCta } from "@/components/BottomCta";
import { FeaturedDevicesCarousel } from "@/components/FeaturedDevicesCarousel";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getAllSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "eSSL BioKey K90 Pro | Products",
  description:
    "AI-powered biometric attendance and access control terminal with 3D facial recognition, optical fingerprint, and cloud synchronization.",
};

export default function ProductsPage() {
  const cms = getAllSiteContent();
  return (
    <main>
      <ProductDetailClient data={cms.productPage} />
      <FeaturedDevicesCarousel data={cms.devices} />
      <BottomCta data={cms.bottomCta} />
    </main>
  );
}
