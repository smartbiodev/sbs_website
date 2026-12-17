"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, ExternalLink, Send, X } from "lucide-react";

const INTEREST_OPTIONS = [
  "Biometric Attendance Systems",
  "eSSL BioKey K90 Pro",
  "Smart Door Locks",
  "Access Control & Speed Gates",
  "AI CCTV Surveillance",
];

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.558.742 4.944 2.022 6.956L3.36 28.99l6.205-1.628A12.93 12.93 0 0 0 16.004 29C23.175 29 29 23.168 29 15.996 29 8.832 23.175 3 16.004 3Zm7.575 18.423c-.32.9-1.86 1.72-2.57 1.83-.66.1-1.5.14-2.42-.15-.56-.18-1.28-.42-2.2-.82-3.87-1.67-6.39-5.57-6.58-5.82-.19-.26-1.57-2.09-1.57-3.99 0-1.9.99-2.83 1.35-3.22.35-.39.77-.49 1.03-.49.26 0 .51.003.74.014.24.012.56-.09.87.66.32.77 1.09 2.66 1.18 2.86.1.19.16.42.03.68-.13.26-.19.42-.38.64-.19.23-.41.5-.58.68-.19.19-.4.4-.17.79.23.39 1.01 1.66 2.16 2.69 1.49 1.33 2.74 1.74 3.13 1.94.39.19.61.16.84-.1.23-.26.97-1.13 1.22-1.52.26-.39.52-.32.87-.19.35.13 2.26 1.07 2.65 1.26.39.19.64.29.74.45.09.16.09.94-.23 1.84Z" />
    </svg>
  );
}

export function WhatsAppLeadWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState("");

  // Show Lead Form popup once on initial website entry, and once when entering/clicking a product
  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    if (pathname?.startsWith("/products")) {
      const productSeen = sessionStorage.getItem("sbs_product_lead_shown");
      if (!productSeen) {
        const timer = setTimeout(() => {
          sessionStorage.setItem("sbs_product_lead_shown", "1");
          sessionStorage.setItem("sbs_entry_lead_shown", "1");
          setInterest("eSSL BioKey K90 Pro");
          setOpen(true);
        }, 650);
        return () => clearTimeout(timer);
      }
      return;
    }

    const entrySeen = sessionStorage.getItem("sbs_entry_lead_shown");
    if (!entrySeen) {
      const timer = setTimeout(() => {
        sessionStorage.setItem("sbs_entry_lead_shown", "1");
        setOpen(true);
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          interest,
          message,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        whatsappUrl?: string;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        setError(json.error ?? "Please fill out all required fields.");
        setSubmitting(false);
        return;
      }

      const waUrl = json.whatsappUrl ?? "https://wa.me/919840000000";
      setSubmittedUrl(waUrl);

      // Automatically trigger WhatsApp message window
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedUrl(null);
    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setMessage("");
    setError("");
  };

  return (
    <>
      {/* Floating WhatsApp Button (Bottom Right) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open WhatsApp Lead Form"
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </button>

      {/* Lead Generating Form Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Lead Generating Form"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-xs transition-opacity sm:items-center"
        >
          <div className="animate-modal-in relative w-full max-w-lg overflow-hidden rounded-[12px] bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0B1B2F] to-[#003EC3] px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold">
                    Request Demo &amp; Instant Quote
                  </h2>
                  <p className="font-[family-name:var(--font-poppins)] text-[11px] text-blue-100">
                    Auto-sends via Email &amp; WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close lead form"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedUrl ? (
              <div className="p-7 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#25D366]" />
                <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#11253E]">
                  Lead Submitted Successfully
                </h3>
                <p className="mt-2 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.6] text-[#536178]">
                  Your inquiry has been saved to our database, email notification was triggered, and WhatsApp is ready with your message.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[4px] bg-[#25D366] px-5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-white hover:bg-[#1ebe5d]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setOpen(false);
                    }}
                    className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F7F9FC] px-5 font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#11253E] hover:bg-slate-100"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 p-6">
                {error && (
                  <p className="rounded-[4px] bg-rose-50 px-3 py-2 text-[12px] font-medium text-rose-600">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] outline-none focus:border-[#0041B8]"
                    />
                  </div>
                  <div>
                    <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] outline-none focus:border-[#0041B8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] outline-none focus:border-[#0041B8]"
                    />
                  </div>
                  <div>
                    <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                      Company
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] outline-none focus:border-[#0041B8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                    Product / Solution Interest
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] bg-white px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] outline-none focus:border-[#0041B8]"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E]">
                    Requirements / Message
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Number of doors, locations, or timeline..."
                    className="mt-1 w-full rounded-[4px] border border-[#E2E8F0] px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] outline-none focus:border-[#0041B8]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-[45px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white shadow-sm transition-all hover:from-[#0F65E8] hover:to-[#0034A6] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? "Sending..."
                      : "Submit & Send via Email + WhatsApp"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
