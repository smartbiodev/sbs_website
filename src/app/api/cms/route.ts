import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  getAllSiteContent,
  getDefaultCmsContent,
  resetAllSiteContent,
  updateSiteSection,
  type CmsContent,
  type CmsSectionKey,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const content = getAllSiteContent();
    return NextResponse.json({ ok: true, content });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to load CMS content" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as
      | { action: "reset" }
      | { key: CmsSectionKey; data: CmsContent[CmsSectionKey] };

    if ("action" in body && body.action === "reset") {
      const content = resetAllSiteContent();
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, content });
    }

    if (!("key" in body) || !(body.key in getDefaultCmsContent())) {
      return NextResponse.json(
        { ok: false, error: "Invalid section key" },
        { status: 400 }
      );
    }

    updateSiteSection(body.key, body.data);
    revalidatePath("/", "layout");

    return NextResponse.json({
      ok: true,
      key: body.key,
      content: getAllSiteContent(),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save CMS content" },
      { status: 500 }
    );
  }
}
