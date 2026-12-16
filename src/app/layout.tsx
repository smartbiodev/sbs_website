import type { Metadata } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppLeadWidget } from "@/components/WhatsAppLeadWidget";
import { getAllSiteContent } from "@/lib/db";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "SBS Smart Biosecure Systems | Start. Scale. Grow.",
    template: "%s | SBS Smart Biosecure Systems",
  },
  description:
    "Unified biometric access control, smart door locks, and cloud visitor intelligence engineered by SBS Smart Biosecure Systems.",
  keywords: [
    "SBS Smart Biosecure Systems",
    "smart access control",
    "biometric terminal",
    "smart door lock",
    "enterprise security",
    "mobile credentials",
    "visitor management",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "SBS Smart Biosecure Systems | Start. Scale. Grow.",
    description:
      "Unified biometric access control, smart door locks, and cloud visitor intelligence built for modern enterprises.",
    siteName: "SBS Smart Biosecure Systems",
  },
  twitter: {
    card: "summary_large_image",
    title: "SBS Smart Biosecure Systems | Start. Scale. Grow.",
    description:
      "Enterprise biometric access control, smart locks, and cloud security.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = getAllSiteContent();
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        <Navbar siteConfig={cms.site} />
        {children}
        <Footer data={cms.footer} brandName={cms.site.brandName} />
        <WhatsAppLeadWidget />
        <ChatbotWidget />
      </body>
    </html>
  );
}
