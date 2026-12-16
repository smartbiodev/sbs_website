import { NextResponse } from "next/server";
import { createInquiry, deleteInquiry, listInquiries } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const inquiries = listInquiries();
    return NextResponse.json({ ok: true, inquiries });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to list inquiries" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      quantity?: number | null;
      product?: string | null;
      source?: string;
    };

    const email = (body.email ?? "").trim();
    const name = (body.name ?? "Subscriber").trim() || "Subscriber";
    const source = (body.source ?? "Website").trim() || "Website";

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Valid email is required" },
        { status: 400 }
      );
    }

    const created = createInquiry({
      name,
      email,
      quantity: typeof body.quantity === "number" ? body.quantity : null,
      product: body.product ?? null,
      source,
    });

    return NextResponse.json({ ok: true, inquiry: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save inquiry" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const idParam = searchParams.get("id");
    const id = idParam ? Number(idParam) : NaN;
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json(
        { ok: false, error: "Valid inquiry id is required" },
        { status: 400 }
      );
    }
    deleteInquiry(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to delete inquiry" },
      { status: 500 }
    );
  }
}
