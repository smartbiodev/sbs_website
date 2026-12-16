"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  Inbox,
  Layers,
  LayoutDashboard,
  Lock,
  Menu,
  MessageSquareQuote,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type {
  CmsContent,
  CmsSectionKey,
  DatabaseConnectionRecord,
  InquiryRecord,
  LeadRecord,
  SiteContentMeta,
} from "@/lib/db";

type TabId =
  | "overview"
  | "databases"
  | "site"
  | "hero"
  | "showcase"
  | "devices"
  | "impact"
  | "testimonials"
  | "newsFaq"
  | "productPage"
  | "blogsPage"
  | "footer";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview & Inquiries", icon: LayoutDashboard },
  { id: "databases", label: "Database Setup", icon: Database },
  { id: "site", label: "Site & Navbar", icon: Globe },
  { id: "hero", label: "Hero & Partners", icon: Sparkles },
  { id: "showcase", label: "Solutions Showcase", icon: Layers },
  { id: "devices", label: "Security Products", icon: ShieldCheck },
  { id: "impact", label: "Video & Impact", icon: FileText },
  { id: "testimonials", label: "Testimonials & Bento", icon: MessageSquareQuote },
  { id: "newsFaq", label: "News, FAQ & CTA", icon: HelpCircle },
  { id: "productPage", label: "Product Page", icon: Package },
  { id: "blogsPage", label: "Blog & Articles", icon: FileText },
  { id: "footer", label: "Footer", icon: Globe },
];

const inputClass =
  "w-full rounded-[6px] border border-[#E2E8F0] bg-white px-3.5 py-2.5 font-[family-name:var(--font-poppins)] text-[13px] text-[#11253E] outline-none transition-colors focus:border-[#0041B8]";

const labelClass =
  "block font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E] mb-1.5";

export function AdminDashboardClient({
  initialContent,
  initialInquiries,
  initialLeads,
  initialSiteMeta,
  initialConnections,
}: {
  initialContent: CmsContent;
  initialInquiries: InquiryRecord[];
  initialLeads: LeadRecord[];
  initialSiteMeta: SiteContentMeta[];
  initialConnections: DatabaseConnectionRecord[];
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const [content, setContent] = useState<CmsContent>(initialContent);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialInquiries);
  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [siteMeta] = useState<SiteContentMeta[]>(initialSiteMeta);
  const [connections, setConnections] =
    useState<DatabaseConnectionRecord[]>(initialConnections);

  // Database Setup form & visual row editor state
  const [editingConnId, setEditingConnId] = useState<number | undefined>(undefined);
  const [connName, setConnName] = useState("");
  const [connProvider, setConnProvider] = useState("PostgreSQL");
  const [connHost, setConnHost] = useState("localhost");
  const [connPort, setConnPort] = useState("5432");
  const [connDbName, setConnDbName] = useState("");
  const [connUser, setConnUser] = useState("");
  const [connUri, setConnUri] = useState("");
  const [editingRowKey, setEditingRowKey] = useState<CmsSectionKey | null>(null);
  const [editingRowJson, setEditingRowJson] = useState("");
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const saveSection = async <K extends CmsSectionKey>(key: K, data: CmsContent[K]) => {
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, data }),
      });
      const json = (await res.json()) as { ok: boolean; content?: CmsContent; error?: string };
      if (!res.ok || !json.ok) {
        showToast(json.error ?? "Failed to save changes");
        return;
      }
      if (json.content) setContent(json.content);
      showToast(`Saved "${key}" to database`);
    } catch {
      showToast("Network error while saving");
    } finally {
      setSaving(false);
    }
  };

  const resetAll = async () => {
    if (!confirm("Reset all website sections to default content?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const json = (await res.json()) as { ok: boolean; content?: CmsContent };
      if (json.ok && json.content) {
        setContent(json.content);
        showToast("All sections reset to default content");
      }
    } finally {
      setSaving(false);
    }
  };

  const removeInquiry = async (id: number) => {
    try {
      const res = await fetch(`/api/inquiries?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setInquiries((prev) => prev.filter((i) => i.id !== id));
        showToast("Inquiry deleted");
      }
    } catch {
      showToast("Failed to delete inquiry");
    }
  };

  const removeLead = async (id: number) => {
    try {
      const res = await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        showToast("Lead deleted");
      }
    } catch {
      showToast("Failed to delete lead");
    }
  };

  const saveDatabaseConnection = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/databases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingConnId,
          name: connName,
          provider: connProvider,
          host: connHost,
          port: connPort,
          database_name: connDbName,
          username: connUser,
          connection_string: connUri,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        connections?: DatabaseConnectionRecord[];
        error?: string;
      };
      if (!res.ok || !json.ok) {
        showToast(json.error ?? "Failed to save database connection");
        return;
      }
      if (json.connections) setConnections(json.connections);
      setEditingConnId(undefined);
      setConnName("");
      setConnDbName("");
      setConnUser("");
      setConnUri("");
      showToast("Database connection saved");
    } finally {
      setSaving(false);
    }
  };

  const activateConnection = async (id: number) => {
    setSaving(true);
    try {
      const res = await fetch("/api/databases", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activeId: id }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        connections?: DatabaseConnectionRecord[];
      };
      if (json.ok && json.connections) {
        setConnections(json.connections);
        showToast("Switched active database connection");
      }
    } finally {
      setSaving(false);
    }
  };

  const removeConnection = async (id: number) => {
    try {
      const res = await fetch(`/api/databases?id=${id}`, { method: "DELETE" });
      const json = (await res.json()) as {
        ok: boolean;
        connections?: DatabaseConnectionRecord[];
      };
      if (json.ok && json.connections) {
        setConnections(json.connections);
        showToast("Connection removed");
      }
    } catch {
      showToast("Failed to delete connection");
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] p-4">
        <div className="w-full max-w-md rounded-[8px] border border-[#E2E8F0] bg-white p-8 shadow-[3px_4px_16px_0px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between">
            <img src="/images/logo.png" alt={content.site.brandName} className="h-9 w-auto" />
            <span className="rounded-full bg-[#DCE8FF] px-3 py-1 font-[family-name:var(--font-poppins)] text-[11px] font-semibold text-[#0041B8]">
              Admin CMS
            </span>
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-[#0B1B2F]">
            Sign in to Admin Panel
          </h1>
          <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[13px] text-[#536178]">
            Manage all website pages, products, blogs, and customer inquiries from SQLite.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (passcode === "admin123" || passcode === "sbs2026") {
                setUnlocked(true);
                setAuthError("");
              } else {
                setAuthError("Invalid passcode. Use admin123");
              }
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className={labelClass}>Admin Passcode</label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode (admin123)"
                className={inputClass}
              />
              {authError && (
                <p className="mt-1.5 text-[12px] font-medium text-rose-600">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="flex h-[45px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white shadow-sm hover:from-[#0F65E8] hover:to-[#0034A6]"
            >
              <Lock className="h-4 w-4" />
              <span>Unlock Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => setUnlocked(true)}
              className="flex h-[40px] w-full cursor-pointer items-center justify-center rounded-[3px] border border-[#E2E8F0] bg-[#F7F9FC] font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E] hover:bg-slate-100"
            >
              Quick Demo Access
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <Link
              href="/"
              className="font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#0041B8] hover:underline"
            >
              ← Back to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] font-[family-name:var(--font-poppins)]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle admin menu"
              className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E2E8F0] text-[#0B1B2F] lg:hidden"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Link href="/" className="flex items-center gap-2.5">
              <img src="/images/logo.png" alt={content.site.brandName} className="h-8 w-auto" />
            </Link>
            <span className="hidden rounded-full bg-[#DCE8FF] px-3 py-1 text-[11px] font-semibold text-[#0041B8] sm:inline-block">
              SQLite CMS
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={resetAll}
              disabled={saving}
              className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#E2E8F0] bg-white px-3 text-[12px] font-medium text-[#536178] hover:border-slate-300 hover:text-[#11253E]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-[38px] items-center gap-1.5 rounded-[4px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-4 text-[12px] font-medium text-white shadow-xs hover:from-[#0F65E8] hover:to-[#0034A6]"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-[6px] bg-[#0B1B2F] px-4 py-3 text-[13px] font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        {/* Sidebar Navigation */}
        <aside
          className={`${
            mobileNavOpen ? "block" : "hidden"
          } w-full shrink-0 lg:block lg:w-[260px]`}
        >
          <nav className="space-y-1 rounded-[8px] border border-[#E2E8F0] bg-white p-3">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[6px] px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#DCE8FF] text-[#0041B8]"
                      : "text-[#536178] hover:bg-[#F7F9FC] hover:text-[#11253E]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Editor Workspace */}
        <main className="min-w-0 flex-1 space-y-6">
          {/* 1. OVERVIEW & ALL DATABASE TABLES */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Leads Table (`leads`)", value: leads.length },
                  { label: "Inquiries Table (`inquiries`)", value: inquiries.length },
                  { label: "CMS Sections (`site_content`)", value: siteMeta.length },
                  {
                    label: "Published Blog Posts",
                    value: content.blogsPage.posts.length + 1,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[8px] border border-[#E2E8F0] bg-white p-5"
                  >
                    <p className="text-[12px] font-medium text-[#536178]">{stat.label}</p>
                    <p className="mt-2 text-[28px] font-semibold text-[#1877F2]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* TABLE 1: LEADS */}
              <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Inbox className="h-5 w-5 text-[#25D366]" />
                    <h2 className="text-[18px] font-semibold text-[#0B1B2F]">
                      Table: `leads` (WhatsApp Lead Generating Form)
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#E9F3EB] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
                    {leads.length} records
                  </span>
                </div>

                {leads.length === 0 ? (
                  <p className="mt-5 rounded-[6px] bg-[#F7F9FC] p-6 text-center text-[13px] text-[#536178]">
                    No leads submitted yet. Click the green WhatsApp icon at the bottom-right of any page to test the lead form.
                  </p>
                ) : (
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] text-[#536178]">
                          <th className="py-2.5 pr-4 font-semibold">ID</th>
                          <th className="py-2.5 pr-4 font-semibold">Name &amp; Company</th>
                          <th className="py-2.5 pr-4 font-semibold">Email &amp; Phone</th>
                          <th className="py-2.5 pr-4 font-semibold">Interest</th>
                          <th className="py-2.5 pr-4 font-semibold">Email Status</th>
                          <th className="py-2.5 pr-4 font-semibold">WhatsApp Status</th>
                          <th className="py-2.5 text-right font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {leads.map((lead) => (
                          <tr key={lead.id}>
                            <td className="py-3 pr-4 font-mono text-[12px] text-[#536178]">
                              #{lead.id}
                            </td>
                            <td className="py-3 pr-4">
                              <p className="font-medium text-[#11253E]">{lead.name}</p>
                              {lead.company && (
                                <p className="text-[11px] text-[#536178]">{lead.company}</p>
                              )}
                            </td>
                            <td className="py-3 pr-4 text-[#536178]">
                              <p>{lead.email}</p>
                              <p className="text-[11px]">{lead.phone}</p>
                            </td>
                            <td className="py-3 pr-4">
                              <p className="font-medium text-[#11253E]">{lead.interest}</p>
                              {lead.message && (
                                <p className="line-clamp-1 max-w-[200px] text-[11px] text-[#536178]">
                                  {lead.message}
                                </p>
                              )}
                            </td>
                            <td className="py-3 pr-4">
                              <span className="rounded bg-[#F7F9FC] px-2 py-1 text-[11px] font-medium text-[#0041B8]">
                                {lead.email_status}
                              </span>
                            </td>
                            <td className="py-3 pr-4">
                              <span className="rounded bg-[#E9F3EB] px-2 py-1 text-[11px] font-medium text-[#15803D]">
                                {lead.whatsapp_status}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => removeLead(lead.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[12px] text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Delete</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* TABLE 2: INQUIRIES */}
              <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Inbox className="h-5 w-5 text-[#0041B8]" />
                    <h2 className="text-[18px] font-semibold text-[#0B1B2F]">
                      Table: `inquiries` (Product Quotes &amp; Newsletter)
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#DCE8FF] px-3 py-1 text-[11px] font-semibold text-[#0041B8]">
                    {inquiries.length} records
                  </span>
                </div>

                {inquiries.length === 0 ? (
                  <p className="mt-5 rounded-[6px] bg-[#F7F9FC] p-6 text-center text-[13px] text-[#536178]">
                    No inquiries yet. Submit a quote on `/products` or subscribe on `/blogs` to see live database records here.
                  </p>
                ) : (
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] text-[#536178]">
                          <th className="py-2.5 pr-4 font-semibold">ID</th>
                          <th className="py-2.5 pr-4 font-semibold">Name</th>
                          <th className="py-2.5 pr-4 font-semibold">Email</th>
                          <th className="py-2.5 pr-4 font-semibold">Product / Source</th>
                          <th className="py-2.5 pr-4 font-semibold">Qty</th>
                          <th className="py-2.5 text-right font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {inquiries.map((inq) => (
                          <tr key={inq.id}>
                            <td className="py-3 pr-4 font-mono text-[12px] text-[#536178]">
                              #{inq.id}
                            </td>
                            <td className="py-3 pr-4 font-medium text-[#11253E]">
                              {inq.name}
                            </td>
                            <td className="py-3 pr-4 text-[#536178]">{inq.email}</td>
                            <td className="py-3 pr-4 text-[#536178]">
                              {inq.product ? `${inq.product} (${inq.source})` : inq.source}
                            </td>
                            <td className="py-3 pr-4 text-[#536178]">
                              {inq.quantity ?? "—"}
                            </td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => removeInquiry(inq.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[12px] text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Delete</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* TABLE 3: SITE_CONTENT */}
              <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-5 w-5 text-[#0041B8]" />
                    <h2 className="text-[18px] font-semibold text-[#0B1B2F]">
                      Table: `site_content` (Dynamic CMS Sections)
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#DCE8FF] px-3 py-1 text-[11px] font-semibold text-[#0041B8]">
                    {siteMeta.length} rows
                  </span>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#536178]">
                        <th className="py-2.5 pr-4 font-semibold">section_key</th>
                        <th className="py-2.5 pr-4 font-semibold">Payload Size</th>
                        <th className="py-2.5 pr-4 font-semibold">updated_at</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {siteMeta.map((row) => (
                        <tr key={row.section_key}>
                          <td className="py-2.5 pr-4 font-mono text-[12px] font-semibold text-[#0041B8]">
                            {row.section_key}
                          </td>
                          <td className="py-2.5 pr-4 text-[#536178]">
                            {row.size_bytes} bytes
                          </td>
                          <td className="py-2.5 pr-4 font-mono text-[12px] text-[#536178]">
                            {row.updated_at}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 1B. DATABASE SETUP & VISUAL EXPLORER */}
          {activeTab === "databases" && (
            <div className="space-y-6">
              {/* Connected Databases List */}
              <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#0B1B2F]">
                      Connected Databases
                    </h2>
                    <p className="mt-1 text-[13px] text-[#536178]">
                      Connect another database (PostgreSQL, MySQL, MongoDB, Turso, or SQLite) and inspect or edit records visually.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DCE8FF] px-3 py-1 text-[11px] font-semibold text-[#0041B8]">
                    {connections.length} Configured
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {connections.map((conn) => (
                    <div
                      key={conn.id}
                      className={`flex flex-col justify-between rounded-[8px] border p-5 ${
                        conn.is_active
                          ? "border-[#0041B8] bg-[#F7F9FC]"
                          : "border-[#E2E8F0] bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-[#DCE8FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0041B8]">
                            {conn.provider}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              conn.is_active
                                ? "bg-[#E9F3EB] text-[#15803D]"
                                : "bg-slate-100 text-[#536178]"
                            }`}
                          >
                            {conn.is_active ? "Active • Connected" : conn.status}
                          </span>
                        </div>
                        <h3 className="mt-3 text-[16px] font-semibold text-[#11253E]">
                          {conn.name}
                        </h3>
                        <p className="mt-1 break-all font-mono text-[11px] text-[#536178]">
                          {conn.connection_string}
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#536178]">
                          Host: {conn.host} • DB: {conn.database_name}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                        {!conn.is_active && (
                          <button
                            type="button"
                            onClick={() => activateConnection(conn.id)}
                            className="cursor-pointer rounded-[4px] bg-[#0041B8] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#003399]"
                          >
                            Set Active
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingConnId(conn.id);
                            setConnName(conn.name);
                            setConnProvider(conn.provider);
                            setConnHost(conn.host);
                            setConnPort(conn.port);
                            setConnDbName(conn.database_name);
                            setConnUser(conn.username);
                            setConnUri(conn.connection_string);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] font-medium text-[#11253E] hover:bg-slate-50"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </button>
                        {!conn.is_active && (
                          <button
                            type="button"
                            onClick={() => removeConnection(conn.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-rose-200 bg-white px-3 py-1.5 text-[11px] font-medium text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3 w-3" /> Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connect New / Edit Database Form */}
              <form
                onSubmit={saveDatabaseConnection}
                className="rounded-[8px] border border-[#E2E8F0] bg-white p-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-[16px] font-semibold text-[#0B1B2F]">
                    {editingConnId ? "Edit Database Connection" : "Connect Another Database"}
                  </h3>
                  {editingConnId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingConnId(undefined);
                        setConnName("");
                        setConnUri("");
                      }}
                      className="cursor-pointer text-[12px] font-medium text-[#536178] hover:text-[#11253E]"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className={labelClass}>Connection Name *</label>
                    <input
                      required
                      className={inputClass}
                      value={connName}
                      onChange={(e) => setConnName(e.target.value)}
                      placeholder="e.g. Production Postgres"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Database Provider</label>
                    <select
                      className={inputClass}
                      value={connProvider}
                      onChange={(e) => setConnProvider(e.target.value)}
                    >
                      <option value="PostgreSQL">PostgreSQL</option>
                      <option value="MySQL">MySQL</option>
                      <option value="SQLite (Local)">SQLite (Local)</option>
                      <option value="MongoDB">MongoDB</option>
                      <option value="Turso / LibSQL">Turso / LibSQL</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Database Name</label>
                    <input
                      className={inputClass}
                      value={connDbName}
                      onChange={(e) => setConnDbName(e.target.value)}
                      placeholder="sbs_production"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Host</label>
                    <input
                      className={inputClass}
                      value={connHost}
                      onChange={(e) => setConnHost(e.target.value)}
                      placeholder="db.example.com"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Port</label>
                    <input
                      className={inputClass}
                      value={connPort}
                      onChange={(e) => setConnPort(e.target.value)}
                      placeholder="5432"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Username</label>
                    <input
                      className={inputClass}
                      value={connUser}
                      onChange={(e) => setConnUser(e.target.value)}
                      placeholder="postgres"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className={labelClass}>Connection String / URI</label>
                    <input
                      className={`${inputClass} font-mono text-[12px]`}
                      value={connUri}
                      onChange={(e) => setConnUri(e.target.value)}
                      placeholder="postgresql://user:password@host:5432/sbs_production"
                    />
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-[4px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-5 text-[13px] font-medium text-white shadow-xs hover:from-[#0F65E8] hover:to-[#0034A6] disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    <span>
                      {editingConnId ? "Update Connection" : "Save & Connect Database"}
                    </span>
                  </button>
                </div>
              </form>

              {/* Visual Data Table Inspector & Row Editor */}
              <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                <h3 className="text-[16px] font-semibold text-[#0B1B2F]">
                  Visual Table Inspector (`site_content`)
                </h3>
                <p className="mt-1 text-[13px] text-[#536178]">
                  Inspect and visually edit any JSON record stored in the active database.
                </p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#536178]">
                        <th className="py-2.5 pr-4 font-semibold">section_key</th>
                        <th className="py-2.5 pr-4 font-semibold">Size</th>
                        <th className="py-2.5 pr-4 font-semibold">Last Updated</th>
                        <th className="py-2.5 text-right font-semibold">Edit Record</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {siteMeta.map((row) => (
                        <tr key={row.section_key}>
                          <td className="py-2.5 pr-4 font-mono text-[12px] font-semibold text-[#0041B8]">
                            {row.section_key}
                          </td>
                          <td className="py-2.5 pr-4 text-[#536178]">
                            {row.size_bytes} bytes
                          </td>
                          <td className="py-2.5 pr-4 font-mono text-[12px] text-[#536178]">
                            {row.updated_at}
                          </td>
                          <td className="py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                const key = row.section_key as CmsSectionKey;
                                setEditingRowKey(key);
                                setEditingRowJson(
                                  JSON.stringify(content[key], null, 2)
                                );
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] bg-[#DCE8FF] px-3 py-1 text-[11px] font-medium text-[#0041B8] hover:bg-[#C6DAFF]"
                            >
                              <Pencil className="h-3 w-3" /> Edit JSON
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {editingRowKey && (
                  <div className="mt-5 rounded-[6px] border border-[#0041B8]/30 bg-[#F7F9FC] p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[12px] font-semibold text-[#0041B8]">
                        Editing `site_content.{editingRowKey}`
                      </p>
                      <button
                        type="button"
                        onClick={() => setEditingRowKey(null)}
                        className="cursor-pointer text-[12px] text-[#536178] hover:text-[#11253E]"
                      >
                        Close
                      </button>
                    </div>
                    <textarea
                      rows={10}
                      value={editingRowJson}
                      onChange={(e) => setEditingRowJson(e.target.value)}
                      className="mt-3 w-full rounded-[6px] border border-[#E2E8F0] bg-white p-3 font-mono text-[12px] text-[#11253E] outline-none focus:border-[#0041B8]"
                    />
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={async () => {
                          try {
                            const parsed = JSON.parse(editingRowJson);
                            await saveSection(editingRowKey, parsed);
                            setEditingRowKey(null);
                          } catch {
                            showToast("Invalid JSON syntax");
                          }
                        }}
                        className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#0041B8] px-4 text-[12px] font-medium text-white hover:bg-[#003399]"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>Save Row to Database</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. SITE & NAVBAR */}
          {activeTab === "site" && (
            <SectionCard
              title="Site Configuration & Navbar"
              saving={saving}
              onSave={() => saveSection("site", content.site)}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Brand Name</label>
                  <input
                    className={inputClass}
                    value={content.site.brandName}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        site: { ...content.site, brandName: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Top Announcement Text</label>
                  <input
                    className={inputClass}
                    value={content.site.announcementText}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        site: { ...content.site, announcementText: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-[14px] font-semibold text-[#11253E]">Navbar Links</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setContent({
                        ...content,
                        site: {
                          ...content.site,
                          navLinks: [
                            ...content.site.navLinks,
                            { label: "New Link", href: "/" },
                          ],
                        },
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#DCE8FF] px-3 py-1.5 text-[12px] font-medium text-[#0041B8]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Link
                  </button>
                </div>
                <div className="mt-3 space-y-3">
                  {content.site.navLinks.map((link, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <input
                        className={`${inputClass} sm:col-span-5`}
                        value={link.label}
                        placeholder="Label"
                        onChange={(e) => {
                          const next = [...content.site.navLinks];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setContent({
                            ...content,
                            site: { ...content.site, navLinks: next },
                          });
                        }}
                      />
                      <input
                        className={`${inputClass} sm:col-span-6`}
                        value={link.href}
                        placeholder="URL (/products)"
                        onChange={(e) => {
                          const next = [...content.site.navLinks];
                          next[idx] = { ...next[idx], href: e.target.value };
                          setContent({
                            ...content,
                            site: { ...content.site, navLinks: next },
                          });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = content.site.navLinks.filter((_, i) => i !== idx);
                          setContent({
                            ...content,
                            site: { ...content.site, navLinks: next },
                          });
                        }}
                        className="flex cursor-pointer items-center justify-center rounded-[6px] border border-[#E2E8F0] text-rose-600 hover:bg-rose-50 sm:col-span-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>
          )}

          {/* 3. HERO & PARTNERS */}
          {activeTab === "hero" && (
            <div className="space-y-6">
              <SectionCard
                title="Hero Section"
                saving={saving}
                onSave={() => saveSection("hero", content.hero)}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Eyebrow Pill</label>
                    <input
                      className={inputClass}
                      value={content.hero.eyebrow}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, eyebrow: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Hero Heading</label>
                    <input
                      className={inputClass}
                      value={content.hero.title}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, title: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Subtitle</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={content.hero.subtitle}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, subtitle: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>CTA Label</label>
                    <input
                      className={inputClass}
                      value={content.hero.ctaLabel}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, ctaLabel: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>CTA Link</label>
                    <input
                      className={inputClass}
                      value={content.hero.ctaHref}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, ctaHref: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Partner Logos Marquee"
                saving={saving}
                onSave={() => saveSection("partners", content.partners)}
              >
                <div className="space-y-3">
                  {content.partners.map((p, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <input
                        className={`${inputClass} sm:col-span-3`}
                        value={p.name}
                        placeholder="Partner Name"
                        onChange={(e) => {
                          const next = [...content.partners];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setContent({ ...content, partners: next });
                        }}
                      />
                      <input
                        className={`${inputClass} sm:col-span-5`}
                        value={p.image}
                        placeholder="Image path"
                        onChange={(e) => {
                          const next = [...content.partners];
                          next[idx] = { ...next[idx], image: e.target.value };
                          setContent({ ...content, partners: next });
                        }}
                      />
                      <input
                        type="number"
                        step="0.01"
                        className={`${inputClass} sm:col-span-2`}
                        value={p.width}
                        onChange={(e) => {
                          const next = [...content.partners];
                          next[idx] = { ...next[idx], width: Number(e.target.value) };
                          setContent({ ...content, partners: next });
                        }}
                      />
                      <input
                        type="number"
                        className={`${inputClass} sm:col-span-2`}
                        value={p.height}
                        onChange={(e) => {
                          const next = [...content.partners];
                          next[idx] = { ...next[idx], height: Number(e.target.value) };
                          setContent({ ...content, partners: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* 4. SHOWCASE */}
          {activeTab === "showcase" && (
            <SectionCard
              title="Solutions Showcase Section"
              saving={saving}
              onSave={() => saveSection("showcase", content.showcase)}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Section Title</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={content.showcase.title}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        showcase: { ...content.showcase, title: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Subtitle</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={content.showcase.subtitle}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        showcase: { ...content.showcase, subtitle: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>CTA Label</label>
                  <input
                    className={inputClass}
                    value={content.showcase.ctaLabel}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        showcase: { ...content.showcase, ctaLabel: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>CTA Link</label>
                  <input
                    className={inputClass}
                    value={content.showcase.ctaHref}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        showcase: { ...content.showcase, ctaHref: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <h3 className="text-[14px] font-semibold text-[#11253E]">Showcase Cards</h3>
                {content.showcase.cards.map((card, idx) => (
                  <div
                    key={card.id}
                    className="grid grid-cols-1 gap-3 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4 sm:grid-cols-3"
                  >
                    <input
                      className={inputClass}
                      value={card.title}
                      placeholder="Card Title"
                      onChange={(e) => {
                        const cards = [...content.showcase.cards];
                        cards[idx] = { ...cards[idx], title: e.target.value };
                        setContent({
                          ...content,
                          showcase: { ...content.showcase, cards },
                        });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={card.image}
                      placeholder="Image Path"
                      onChange={(e) => {
                        const cards = [...content.showcase.cards];
                        cards[idx] = { ...cards[idx], image: e.target.value };
                        setContent({
                          ...content,
                          showcase: { ...content.showcase, cards },
                        });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={card.href}
                      placeholder="Target Link"
                      onChange={(e) => {
                        const cards = [...content.showcase.cards];
                        cards[idx] = { ...cards[idx], href: e.target.value };
                        setContent({
                          ...content,
                          showcase: { ...content.showcase, cards },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {/* 5. SECURITY PRODUCTS */}
          {activeTab === "devices" && (
            <SectionCard
              title="Advanced Security Products"
              saving={saving}
              onSave={() => saveSection("devices", content.devices)}
            >
              <div>
                <label className={labelClass}>Section Title</label>
                <input
                  className={inputClass}
                  value={content.devices.title}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      devices: { ...content.devices, title: e.target.value },
                    })
                  }
                />
              </div>

              <div className="mt-6 flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-[#11253E]">Product Cards</h3>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      devices: {
                        ...content.devices,
                        devices: [
                          ...content.devices.devices,
                          {
                            id: `dev-${Date.now()}`,
                            name: "New Security Terminal",
                            description: "Biometric access terminal description.",
                            image: "/images/device-mb20vl.png",
                            href: "/products",
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#DCE8FF] px-3 py-1.5 text-[12px] font-medium text-[#0041B8]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Product
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {content.devices.devices.map((dev, idx) => (
                  <div
                    key={dev.id}
                    className="space-y-3 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        className={inputClass}
                        value={dev.name}
                        placeholder="Device Name"
                        onChange={(e) => {
                          const devices = [...content.devices.devices];
                          devices[idx] = { ...devices[idx], name: e.target.value };
                          setContent({
                            ...content,
                            devices: { ...content.devices, devices },
                          });
                        }}
                      />
                      <input
                        className={inputClass}
                        value={dev.image}
                        placeholder="Image Path"
                        onChange={(e) => {
                          const devices = [...content.devices.devices];
                          devices[idx] = { ...devices[idx], image: e.target.value };
                          setContent({
                            ...content,
                            devices: { ...content.devices, devices },
                          });
                        }}
                      />
                      <div className="flex gap-2">
                        <input
                          className={inputClass}
                          value={dev.href}
                          placeholder="Link (/products)"
                          onChange={(e) => {
                            const devices = [...content.devices.devices];
                            devices[idx] = { ...devices[idx], href: e.target.value };
                            setContent({
                              ...content,
                              devices: { ...content.devices, devices },
                            });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const devices = content.devices.devices.filter((_, i) => i !== idx);
                            setContent({
                              ...content,
                              devices: { ...content.devices, devices },
                            });
                          }}
                          className="flex w-10 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={dev.description}
                      onChange={(e) => {
                        const devices = [...content.devices.devices];
                        devices[idx] = { ...devices[idx], description: e.target.value };
                        setContent({
                          ...content,
                          devices: { ...content.devices, devices },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {/* 6. VIDEO & IMPACT */}
          {activeTab === "impact" && (
            <div className="space-y-6">
              <SectionCard
                title="Video Banner"
                saving={saving}
                onSave={() => saveSection("video", content.video)}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Video Title</label>
                    <input
                      className={inputClass}
                      value={content.video.title}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          video: { ...content.video, title: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Duration</label>
                    <input
                      className={inputClass}
                      value={content.video.duration}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          video: { ...content.video, duration: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>Thumbnail Image Path</label>
                    <input
                      className={inputClass}
                      value={content.video.thumbnail}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          video: { ...content.video, thumbnail: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Smart Workplace Security (Impact Section)"
                saving={saving}
                onSave={() => saveSection("impact", content.impact)}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Section Title</label>
                    <input
                      className={inputClass}
                      value={content.impact.title}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          impact: { ...content.impact, title: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Subtitle</label>
                    <input
                      className={inputClass}
                      value={content.impact.subtitle}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          impact: { ...content.impact, subtitle: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {content.impact.rows.map((row, idx) => (
                    <div
                      key={row.id}
                      className="space-y-3 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          className={inputClass}
                          value={row.title}
                          onChange={(e) => {
                            const rows = [...content.impact.rows];
                            rows[idx] = { ...rows[idx], title: e.target.value };
                            setContent({
                              ...content,
                              impact: { ...content.impact, rows },
                            });
                          }}
                        />
                        <input
                          className={inputClass}
                          value={row.image}
                          onChange={(e) => {
                            const rows = [...content.impact.rows];
                            rows[idx] = { ...rows[idx], image: e.target.value };
                            setContent({
                              ...content,
                              impact: { ...content.impact, rows },
                            });
                          }}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className={inputClass}
                        value={row.description}
                        onChange={(e) => {
                          const rows = [...content.impact.rows];
                          rows[idx] = { ...rows[idx], description: e.target.value };
                          setContent({
                            ...content,
                            impact: { ...content.impact, rows },
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* 7. TESTIMONIALS & BENTO */}
          {activeTab === "testimonials" && (
            <div className="space-y-6">
              <SectionCard
                title="Testimonials Carousel"
                saving={saving}
                onSave={() => saveSection("testimonials", content.testimonials)}
              >
                <div>
                  <label className={labelClass}>Section Title</label>
                  <input
                    className={inputClass}
                    value={content.testimonials.title}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        testimonials: {
                          ...content.testimonials,
                          title: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="mt-4 space-y-3">
                  {content.testimonials.items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="space-y-2 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          className={inputClass}
                          value={item.company}
                          onChange={(e) => {
                            const items = [...content.testimonials.items];
                            items[idx] = { ...items[idx], company: e.target.value };
                            setContent({
                              ...content,
                              testimonials: { ...content.testimonials, items },
                            });
                          }}
                        />
                        <input
                          className={inputClass}
                          value={item.shortMark}
                          onChange={(e) => {
                            const items = [...content.testimonials.items];
                            items[idx] = { ...items[idx], shortMark: e.target.value };
                            setContent({
                              ...content,
                              testimonials: { ...content.testimonials, items },
                            });
                          }}
                        />
                        <input
                          className={inputClass}
                          value={item.tileBg}
                          onChange={(e) => {
                            const items = [...content.testimonials.items];
                            items[idx] = { ...items[idx], tileBg: e.target.value };
                            setContent({
                              ...content,
                              testimonials: { ...content.testimonials, items },
                            });
                          }}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className={inputClass}
                        value={item.quote}
                        onChange={(e) => {
                          const items = [...content.testimonials.items];
                          items[idx] = { ...items[idx], quote: e.target.value };
                          setContent({
                            ...content,
                            testimonials: { ...content.testimonials, items },
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title="Smart Security Services (Bento Grid)"
                saving={saving}
                onSave={() => saveSection("bento", content.bento)}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Section Title</label>
                    <input
                      className={inputClass}
                      value={content.bento.title}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          bento: { ...content.bento, title: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Subtitle</label>
                    <input
                      className={inputClass}
                      value={content.bento.subtitle}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          bento: { ...content.bento, subtitle: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {content.bento.cards.map((card, idx) =>
                    card.isVisualCenter ? null : (
                      <div
                        key={card.id}
                        className="space-y-2 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                      >
                        <input
                          className={inputClass}
                          value={card.title ?? ""}
                          onChange={(e) => {
                            const cards = [...content.bento.cards];
                            cards[idx] = {
                              ...card,
                              title: e.target.value,
                            } as (typeof cards)[number];
                            setContent({
                              ...content,
                              bento: { ...content.bento, cards },
                            });
                          }}
                        />
                        <textarea
                          rows={2}
                          className={inputClass}
                          value={card.description ?? ""}
                          onChange={(e) => {
                            const cards = [...content.bento.cards];
                            cards[idx] = {
                              ...card,
                              description: e.target.value,
                            } as (typeof cards)[number];
                            setContent({
                              ...content,
                              bento: { ...content.bento, cards },
                            });
                          }}
                        />
                      </div>
                    )
                  )}
                </div>
              </SectionCard>
            </div>
          )}

          {/* 8. NEWS, FAQ & BOTTOM CTA */}
          {activeTab === "newsFaq" && (
            <div className="space-y-6">
              <SectionCard
                title="Frequently Asked Questions (Home)"
                saving={saving}
                onSave={() => saveSection("faq", content.faq)}
              >
                <div className="space-y-3">
                  {content.faq.items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="space-y-2 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                    >
                      <input
                        className={inputClass}
                        value={item.question}
                        onChange={(e) => {
                          const items = [...content.faq.items];
                          items[idx] = { ...items[idx], question: e.target.value };
                          setContent({
                            ...content,
                            faq: { ...content.faq, items },
                          });
                        }}
                      />
                      <textarea
                        rows={2}
                        className={inputClass}
                        value={item.answer}
                        onChange={(e) => {
                          const items = [...content.faq.items];
                          items[idx] = { ...items[idx], answer: e.target.value };
                          setContent({
                            ...content,
                            faq: { ...content.faq, items },
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title="Bottom CTA Banner"
                saving={saving}
                onSave={() => saveSection("bottomCta", content.bottomCta)}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Heading</label>
                    <input
                      className={inputClass}
                      value={content.bottomCta.title}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          bottomCta: { ...content.bottomCta, title: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Button Label</label>
                    <input
                      className={inputClass}
                      value={content.bottomCta.ctaLabel}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          bottomCta: { ...content.bottomCta, ctaLabel: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>CTA Link (WhatsApp / URL)</label>
                    <input
                      className={inputClass}
                      value={content.bottomCta.ctaHref}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          bottomCta: { ...content.bottomCta, ctaHref: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Subtitle</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={content.bottomCta.subtitle}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          bottomCta: { ...content.bottomCta, subtitle: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </SectionCard>
            </div>
          )}

          {/* 9. PRODUCT PAGE */}
          {activeTab === "productPage" && (
            <SectionCard
              title="Product Page (eSSL BioKey K90 Pro)"
              saving={saving}
              onSave={() => saveSection("productPage", content.productPage)}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Hero Eyebrow</label>
                  <input
                    className={inputClass}
                    value={content.productPage.hero.eyebrow}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        productPage: {
                          ...content.productPage,
                          hero: {
                            ...content.productPage.hero,
                            eyebrow: e.target.value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Hero Title</label>
                  <input
                    className={inputClass}
                    value={content.productPage.hero.title}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        productPage: {
                          ...content.productPage,
                          hero: { ...content.productPage.hero, title: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Hero Description</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={content.productPage.hero.description}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        productPage: {
                          ...content.productPage,
                          hero: {
                            ...content.productPage.hero,
                            description: e.target.value,
                          },
                        },
                      })
                    }
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <h3 className="text-[14px] font-semibold text-[#11253E]">
                  Hardware Editions &amp; Pricing
                </h3>
                {content.productPage.variants.map((v, idx) => (
                  <div
                    key={v.id}
                    className="grid grid-cols-1 gap-3 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4 sm:grid-cols-3"
                  >
                    <input
                      className={inputClass}
                      value={v.name}
                      onChange={(e) => {
                        const variants = [...content.productPage.variants];
                        variants[idx] = { ...variants[idx], name: e.target.value };
                        setContent({
                          ...content,
                          productPage: { ...content.productPage, variants },
                        });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={v.price}
                      onChange={(e) => {
                        const variants = [...content.productPage.variants];
                        variants[idx] = { ...variants[idx], price: e.target.value };
                        setContent({
                          ...content,
                          productPage: { ...content.productPage, variants },
                        });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={v.sku}
                      onChange={(e) => {
                        const variants = [...content.productPage.variants];
                        variants[idx] = { ...variants[idx], sku: e.target.value };
                        setContent({
                          ...content,
                          productPage: { ...content.productPage, variants },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {/* 10. BLOG & ARTICLES */}
          {activeTab === "blogsPage" && (
            <SectionCard
              title="Blog & Articles Manager"
              saving={saving}
              onSave={() => saveSection("blogsPage", content.blogsPage)}
            >
              <div className="space-y-4 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0041B8]">
                  Featured Blog Post
                </p>
                <input
                  className={inputClass}
                  value={content.blogsPage.featuredPost.title}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      blogsPage: {
                        ...content.blogsPage,
                        featuredPost: {
                          ...content.blogsPage.featuredPost,
                          title: e.target.value,
                        },
                      },
                    })
                  }
                />
                <textarea
                  rows={2}
                  className={inputClass}
                  value={content.blogsPage.featuredPost.excerpt}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      blogsPage: {
                        ...content.blogsPage,
                        featuredPost: {
                          ...content.blogsPage.featuredPost,
                          excerpt: e.target.value,
                        },
                      },
                    })
                  }
                />
              </div>

              <div className="mt-6 flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-[#11253E]">
                  Blog Articles ({content.blogsPage.posts.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      blogsPage: {
                        ...content.blogsPage,
                        posts: [
                          {
                            slug: `article-${Date.now()}`,
                            category: "Biometrics",
                            date: "Dec 16, 2026",
                            readTime: "4 min",
                            title: "New Security Architecture Article",
                            excerpt: "Summary of the new security article.",
                            image: "/images/news-1.jpg",
                            author: "VeroGate Engineering",
                            authorRole: "Security Team",
                            intro: "Article introduction paragraph.",
                            sections: [
                              {
                                heading: "1. Overview",
                                body: "Detailed technical breakdown.",
                              },
                            ],
                            nextSlug: "offline-first-biometric-matching",
                          },
                          ...content.blogsPage.posts,
                        ],
                      },
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#DCE8FF] px-3 py-1.5 text-[12px] font-medium text-[#0041B8]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Article
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {content.blogsPage.posts.map((post, idx) => (
                  <div
                    key={post.slug}
                    className="space-y-3 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <input
                        className={`${inputClass} sm:col-span-5`}
                        value={post.title}
                        placeholder="Title"
                        onChange={(e) => {
                          const posts = [...content.blogsPage.posts];
                          posts[idx] = { ...posts[idx], title: e.target.value };
                          setContent({
                            ...content,
                            blogsPage: { ...content.blogsPage, posts },
                          });
                        }}
                      />
                      <input
                        className={`${inputClass} sm:col-span-3`}
                        value={post.slug}
                        placeholder="URL Slug"
                        onChange={(e) => {
                          const posts = [...content.blogsPage.posts];
                          posts[idx] = { ...posts[idx], slug: e.target.value };
                          setContent({
                            ...content,
                            blogsPage: { ...content.blogsPage, posts },
                          });
                        }}
                      />
                      <input
                        className={`${inputClass} sm:col-span-3`}
                        value={post.date}
                        placeholder="Date"
                        onChange={(e) => {
                          const posts = [...content.blogsPage.posts];
                          posts[idx] = { ...posts[idx], date: e.target.value };
                          setContent({
                            ...content,
                            blogsPage: { ...content.blogsPage, posts },
                          });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const posts = content.blogsPage.posts.filter((_, i) => i !== idx);
                          setContent({
                            ...content,
                            blogsPage: { ...content.blogsPage, posts },
                          });
                        }}
                        className="flex cursor-pointer items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-rose-600 hover:bg-rose-50 sm:col-span-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={post.excerpt}
                      onChange={(e) => {
                        const posts = [...content.blogsPage.posts];
                        posts[idx] = { ...posts[idx], excerpt: e.target.value };
                        setContent({
                          ...content,
                          blogsPage: { ...content.blogsPage, posts },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {/* 11. FOOTER */}
          {activeTab === "footer" && (
            <SectionCard
              title="Footer Link Columns"
              saving={saving}
              onSave={() => saveSection("footer", content.footer)}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {content.footer.columns.map((col, colIdx) => (
                  <div
                    key={col.heading}
                    className="space-y-3 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                  >
                    <p className="text-[13px] font-semibold text-[#11253E]">
                      Column {colIdx + 1}: {col.heading}
                    </p>
                    {col.links.map((link, linkIdx) => (
                      <div key={linkIdx} className="space-y-1.5">
                        <input
                          className={inputClass}
                          value={link.label}
                          onChange={(e) => {
                            const columns = [...content.footer.columns];
                            const links = [...columns[colIdx].links];
                            links[linkIdx] = { ...links[linkIdx], label: e.target.value };
                            columns[colIdx] = { ...columns[colIdx], links };
                            setContent({
                              ...content,
                              footer: { ...content.footer, columns },
                            });
                          }}
                        />
                        <input
                          className={inputClass}
                          value={link.href}
                          onChange={(e) => {
                            const columns = [...content.footer.columns];
                            const links = [...columns[colIdx].links];
                            links[linkIdx] = { ...links[linkIdx], href: e.target.value };
                            columns[colIdx] = { ...columns[colIdx], links };
                            setContent({
                              ...content,
                              footer: { ...content.footer, columns },
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </SectionCard>
          )}
        </main>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  saving,
  onSave,
  children,
}: {
  title: string;
  saving: boolean;
  onSave: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <h2 className="text-[18px] font-semibold text-[#0B1B2F]">{title}</h2>
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-[4px] bg-gradient-to-r from-[#1472FF] to-[#003EC3] px-5 text-[13px] font-medium text-white shadow-xs transition-all hover:from-[#0F65E8] hover:to-[#0034A6] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}
