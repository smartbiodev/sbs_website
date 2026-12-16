import { NextResponse } from "next/server";
import { createLead, deleteLead, listLeads } from "@/lib/db";

export const dynamic = "force-dynamic";

const DEFAULT_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919840000000";

async function trySendAutomaticEmail(lead: {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
}): Promise<string> {
  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.LEAD_NOTIFY_EMAIL;
  const webhookUrl = process.env.LEAD_EMAIL_WEBHOOK_URL;

  const htmlBody = `
    <h2>New Lead from SBS Smart Biosecure Systems</h2>
    <p><strong>Name:</strong> ${lead.name}</p>
    <p><strong>Email:</strong> ${lead.email}</p>
    <p><strong>Phone / WhatsApp:</strong> ${lead.phone}</p>
    <p><strong>Company:</strong> ${lead.company || "N/A"}</p>
    <p><strong>Interest:</strong> ${lead.interest}</p>
    <p><strong>Message:</strong> ${lead.message || "N/A"}</p>
  `;

  if (resendKey && notifyEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL ?? "SBS Leads <onboarding@resend.dev>",
          to: [notifyEmail],
          reply_to: lead.email,
          subject: `New Lead: ${lead.name} — ${lead.interest}`,
          html: htmlBody,
        }),
      });
      if (res.ok) return "Sent (Resend)";
      return `Failed (${res.status})`;
    } catch {
      return "Email Error";
    }
  }

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, html: htmlBody }),
      });
      if (res.ok) return "Sent (Webhook)";
      return `Webhook Failed (${res.status})`;
    } catch {
      return "Webhook Error";
    }
  }

  return "Logged (set RESEND_API_KEY to send)";
}

async function trySendAutomaticWhatsApp(text: string): Promise<string> {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const adminTo = process.env.WHATSAPP_ADMIN_TO ?? DEFAULT_WHATSAPP_NUMBER;

  if (token && phoneId) {
    try {
      const res = await fetch(
        `https://graph.facebook.com/v21.0/${phoneId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: adminTo,
            type: "text",
            text: { body: text },
          }),
        }
      );
      if (res.ok) return "Sent (Cloud API)";
      return `API Redirected (${res.status})`;
    } catch {
      return "Redirected (wa.me)";
    }
  }

  return "Redirected (wa.me)";
}

export async function GET() {
  try {
    return NextResponse.json({ ok: true, leads: listLeads() });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to list leads" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      interest?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const company = (body.company ?? "").trim();
    const interest = (body.interest ?? "Biometric Access Systems").trim();
    const message = (body.message ?? "").trim();

    if (!name || !email || !email.includes("@") || !phone) {
      return NextResponse.json(
        { ok: false, error: "Name, valid email, and phone number are required." },
        { status: 400 }
      );
    }

    const whatsappText = [
      `Hello SBS Smart Biosecure Systems,`,
      `New Lead Inquiry:`,
      `• Name: ${name}`,
      `• Email: ${email}`,
      `• Phone: ${phone}`,
      company ? `• Company: ${company}` : null,
      `• Interest: ${interest}`,
      message ? `• Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappText
    )}`;

    const [emailStatus, whatsappStatus] = await Promise.all([
      trySendAutomaticEmail({ name, email, phone, company, interest, message }),
      trySendAutomaticWhatsApp(whatsappText),
    ]);

    const lead = createLead({
      name,
      email,
      phone,
      company,
      interest,
      message,
      email_status: emailStatus,
      whatsapp_status: whatsappStatus,
    });

    return NextResponse.json(
      { ok: true, lead, whatsappUrl },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to submit lead" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json(
        { ok: false, error: "Valid lead id is required" },
        { status: 400 }
      );
    }
    deleteLead(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to delete lead" },
      { status: 500 }
    );
  }
}
