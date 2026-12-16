import { NextResponse } from "next/server";
import { getAllSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export interface ChatProductSuggestion {
  name: string;
  subtitle: string;
  price?: string;
  image: string;
  href: string;
}

export interface ChatReply {
  reply: string;
  products?: ChatProductSuggestion[];
  suggestions?: string[];
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: string };
    const raw = (body.message ?? "").trim();
    const q = raw.toLowerCase();

    if (!raw) {
      return NextResponse.json(
        { ok: false, error: "Message is required" },
        { status: 400 }
      );
    }

    const cms = getAllSiteContent();
    const { productPage, devices, faq, showcase, bottomCta } = cms;

    const allSuggestions: ChatProductSuggestion[] = [
      {
        name: productPage.hero.title.replace("\n", " "),
        subtitle: productPage.hero.subtitle,
        price: productPage.variants[0]?.price,
        image: productPage.gallery[0]?.image ?? "/images/device-mb20vl.png",
        href: "/products",
      },
      ...devices.devices.map((d) => ({
        name: d.name,
        subtitle: d.description.replace("\n", " "),
        image: d.image,
        href: d.href || "/products",
      })),
    ];

    // 1. Greeting
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
      return NextResponse.json({
        ok: true,
        data: {
          reply: `Hello! I'm the ${cms.site.brandName} Assistant. I have live access to our product catalog, pricing, technical specs, and FAQs. How can I help you today?`,
          products: allSuggestions.slice(0, 2),
          suggestions: [
            "Show all products",
            "BioKey K90 Pro price & specs",
            "Compare biometric models",
            "Offline & OSDP support",
          ],
        } satisfies ChatReply,
      });
    }

    // 2. Compare models
    if (q.includes("compare") || q.includes("difference") || q.includes("vs")) {
      const lines = productPage.comparison.models
        .map(
          (m) =>
            `• ${m.name} (${m.price}): ${m.sensor}, ${m.capacity}, ${m.speed}, ${m.connectivity}`
        )
        .join("\n");
      return NextResponse.json({
        ok: true,
        data: {
          reply: `Here is our side-by-side comparison from the live database:\n\n${lines}`,
          products: productPage.comparison.models.map((m) => ({
            name: m.name,
            subtitle: `${m.capacity} • ${m.speed}`,
            price: m.price,
            image: m.image,
            href: "/products#compare-models",
          })),
          suggestions: [
            "BioKey K90 Pro specs",
            "Request a demo",
            "Offline & OSDP support",
          ],
        } satisfies ChatReply,
      });
    }

    // 3. Specific product match (BioKey K90 Pro, MB20 VL, VF300 Pro, Bio Entry X, or any admin-added device)
    const matchedDevice = devices.devices.find(
      (d) =>
        q.includes(d.name.toLowerCase()) ||
        d.name
          .toLowerCase()
          .split(/\s+/)
          .some((part) => part.length > 2 && q.includes(part))
    );

    if (
      q.includes("biokey") ||
      q.includes("k90") ||
      q.includes("price") ||
      q.includes("cost") ||
      q.includes("mifare") ||
      q.includes("desfire") ||
      q.includes("variant")
    ) {
      const variantsText = productPage.variants
        .map((v) => `• ${v.name}: ${v.price} (SKU: ${v.sku}, ${v.power})`)
        .join("\n");
      const specsText = productPage.quickSpecs
        .map((s) => `${s.label}: ${s.value}`)
        .join(" | ");

      return NextResponse.json({
        ok: true,
        data: {
          reply: `${productPage.hero.title.replace("\n", " ")} — ${productPage.hero.subtitle}.\n\nEditions & Pricing:\n${variantsText}\n\nKey Specs: ${specsText}`,
          products: [allSuggestions[0]],
          suggestions: [
            "Compare biometric models",
            "Technical specifications",
            "Request a demo",
          ],
        } satisfies ChatReply,
      });
    }

    if (matchedDevice) {
      const compMatch = productPage.comparison.models.find((m) =>
        m.name.toLowerCase().includes(matchedDevice.name.toLowerCase())
      );
      return NextResponse.json({
        ok: true,
        data: {
          reply: `${matchedDevice.name}: ${matchedDevice.description.replace("\n", " ")}${
            compMatch
              ? `\n\n• Starting Price: ${compMatch.price}\n• Sensor: ${compMatch.sensor}\n• Capacity: ${compMatch.capacity}\n• Speed: ${compMatch.speed}`
              : ""
          }`,
          products: [
            {
              name: matchedDevice.name,
              subtitle: matchedDevice.description.replace("\n", " "),
              price: compMatch?.price,
              image: matchedDevice.image,
              href: matchedDevice.href || "/products",
            },
          ],
          suggestions: [
            "Show all products",
            "Compare biometric models",
            "Request a demo",
          ],
        } satisfies ChatReply,
      });
    }

    // 4. Show all products / catalog
    if (
      q.includes("product") ||
      q.includes("catalog") ||
      q.includes("device") ||
      q.includes("hardware") ||
      q.includes("all") ||
      q.includes("solution")
    ) {
      const solutionsList = showcase.cards.map((c) => c.title).join(", ");
      return NextResponse.json({
        ok: true,
        data: {
          reply: `We offer ${allSuggestions.length} featured security devices across ${solutionsList}. Select any product below to view full specifications:`,
          products: allSuggestions,
          suggestions: [
            "BioKey K90 Pro price & specs",
            "Compare biometric models",
            "Request a demo",
          ],
        } satisfies ChatReply,
      });
    }

    // 5. Technical specs
    if (q.includes("spec") || q.includes("capacity") || q.includes("dimension") || q.includes("power")) {
      const specs = productPage.techSpecs
        .map((s) => `• ${s.label}: ${s.value}`)
        .join("\n");
      return NextResponse.json({
        ok: true,
        data: {
          reply: `Full technical specifications for ${productPage.hero.title.replace("\n", " ")}:\n\n${specs}`,
          products: [allSuggestions[0]],
          suggestions: ["Compare biometric models", "Offline & OSDP support"],
        } satisfies ChatReply,
      });
    }

    // 6. Demo / Quote / Contact / WhatsApp
    if (
      q.includes("demo") ||
      q.includes("quote") ||
      q.includes("contact") ||
      q.includes("sales") ||
      q.includes("buy")
    ) {
      return NextResponse.json({
        ok: true,
        data: {
          reply: `You can request a tailored demo or enterprise volume quote right away! Click the green WhatsApp button on the bottom-right to submit your requirements, or use our direct demo link: ${bottomCta.ctaHref}`,
          products: [allSuggestions[0]],
          suggestions: ["Show all products", "BioKey K90 Pro price & specs"],
        } satisfies ChatReply,
      });
    }

    // 7. Search FAQs (both Home FAQs & Product FAQs)
    const allFaqs = [...faq.items, ...productPage.faqs];
    const matchedFaq = allFaqs.find((item) => {
      const words = q.split(/\s+/).filter((w) => w.length > 3);
      const haystack = `${item.question} ${item.answer}`.toLowerCase();
      return words.some((w) => haystack.includes(w));
    });

    if (matchedFaq) {
      return NextResponse.json({
        ok: true,
        data: {
          reply: `${matchedFaq.question}\n\n${matchedFaq.answer}`,
          suggestions: [
            "Show all products",
            "BioKey K90 Pro price & specs",
            "Request a demo",
          ],
        } satisfies ChatReply,
      });
    }

    // 8. Fallback with live catalog overview
    return NextResponse.json({
      ok: true,
      data: {
        reply: `I can help you with product details, pricing, comparisons, technical specs, and FAQs for ${cms.site.brandName}. Try asking about any of our devices below:`,
        products: allSuggestions.slice(0, 3),
        suggestions: [
          "Show all products",
          "BioKey K90 Pro price & specs",
          "Compare biometric models",
          "Offline & OSDP support",
        ],
      } satisfies ChatReply,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Chat error" },
      { status: 500 }
    );
  }
}
