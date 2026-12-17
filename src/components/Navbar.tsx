"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, Phone, X } from "lucide-react";
import {
  FAQ_SECTION,
  FEATURED_DEVICES_SECTION,
  NEWS_SECTION,
  SHOWCASE_SECTION,
  SITE_CONFIG,
} from "@/data/home";

export function Navbar({
  siteConfig = SITE_CONFIG,
}: {
  siteConfig?: typeof SITE_CONFIG;
}) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportSent, setSupportSent] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportTopic, setSupportTopic] = useState("Fingerprint");
  const headerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMenuOpen(false);
        setSupportOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const searchableItems = useMemo(() => {
    const items = [
      ...SHOWCASE_SECTION.cards.map((c) => ({
        title: c.title,
        category: "Showcase",
        href: c.href,
      })),
      ...FEATURED_DEVICES_SECTION.devices.map((d) => ({
        title: d.name,
        category: "Hardware",
        href: d.href,
      })),
      ...NEWS_SECTION.articles.map((a) => ({
        title: a.title,
        category: a.category,
        href: a.href,
      })),
      ...FAQ_SECTION.items.map((f) => ({
        title: f.question,
        category: "FAQ",
        href: "/#faq",
      })),
    ];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items.slice(0, 6);
    return items.filter(
      (i) => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <div id="top" ref={headerRef} className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(15,23,42,0.06)]">
      {/* Top Announcement Bar */}
      <div
        className="flex h-[34px] w-full items-center justify-center overflow-hidden px-4 text-center font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-[18px] text-white"
        style={{
          background: "linear-gradient(90deg, #1877F2 0%, #0C4CD4 50%, #0022B6 100%)",
        }}
      >
        <Link href="/#impact" className="truncate hover:underline">
          {siteConfig.announcementText}
        </Link>
      </div>

      <header className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-[80px]">
        {/* Left: SBS Smart Biosecure Systems Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center focus:outline-none"
          aria-label={siteConfig.brandName}
        >
          <img
            src="/images/logo.png"
            alt={siteConfig.brandName}
            width={136}
            height={37}
            className="h-9 w-auto"
          />
        </Link>

        {/* Center: Exact Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navLinks.map((item) => {
            const hasDropdown = Boolean(item.dropdown?.length);
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
              >
                {hasDropdown ? (
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1.5 py-2 font-[family-name:var(--font-poppins)] text-[12px] font-medium leading-[18px] tracking-[0] text-[#0B1B2F] transition-colors hover:text-[#0b57d0]"
                  >
                    <span>{item.label}</span>
                    <svg
                      width="7"
                      height="5"
                      viewBox="0 0 7 5"
                      fill="currentColor"
                      aria-hidden="true"
                      className={`text-[#0B1B2F] transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-[#0b57d0]" : ""
                      }`}
                    >
                      <path d="M3.5 5L0 0h7L3.5 5z" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center py-2 font-[family-name:var(--font-poppins)] text-[13px] font-medium leading-[18px] tracking-[0] text-[#0B1B2F] transition-colors hover:text-[#0b57d0]"
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown Panel */}
                {hasDropdown && isOpen && (
                  <div className="absolute left-0 top-full w-64 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
                    {item.dropdown!.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-50"
                      >
                        <p className="text-xs font-semibold text-slate-900">{sub.label}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{sub.description}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Exact 3 Action Icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setMenuOpen(false);
              setSupportOpen(false);
            }}
            aria-label="Search products and solutions"
            aria-expanded={searchOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-slate-100"
          >
            <img src="/images/nav-search.png" alt="" className="h-5 w-5 object-contain" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setSearchOpen(false);
              setSupportOpen(false);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-slate-100"
          >
            <img src="/images/nav-menu.png" alt="" className="h-5 w-5 object-contain" />
          </button>

          <button
            type="button"
            onClick={() => {
              setSupportOpen(true);
              setSupportSent(false);
              setSearchOpen(false);
              setMenuOpen(false);
            }}
            aria-label="Customer support and demo request"
            className="flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-105"
          >
            <img src="/images/nav-support.png" alt="" className="h-9 w-9 object-contain" />
          </button>
        </div>
      </header>

      {/* Functional Search Bar Panel */}
      {searchOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <img src="/images/nav-search.png" alt="" className="h-4 w-4 opacity-70" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Fingerprint, Face, Boom Barrier, Turnstiles, FAQs..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 divide-y divide-slate-100">
              {searchableItems.length > 0 ? (
                searchableItems.map((res) => (
                  <Link
                    key={res.title}
                    href={res.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between py-2.5 text-sm hover:text-[#0b57d0]"
                  >
                    <span className="font-medium text-slate-800">{res.title}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                      {res.category}
                    </span>
                  </Link>
                ))
              ) : (
                <p className="py-3 text-xs text-slate-500">
                  No matching products or topics found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Functional Quick Menu / Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Quick Menu"
          className="border-t border-slate-100 bg-white px-4 py-5 shadow-lg sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.navLinks.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-slate-900 hover:text-[#0b57d0]"
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <ul className="mt-2 space-y-1.5">
                    {item.dropdown.map((sub) => (
                      <li key={sub.label}>
                        <a
                          href={sub.href}
                          onClick={() => setMenuOpen(false)}
                          className="text-xs text-slate-500 hover:text-[#0b57d0]"
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </nav>
      )}

      {/* Functional Support / Demo Modal */}
      {supportOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contact SBS Support"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setSupportOpen(false)}
              aria-label="Close support dialog"
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <img src="/images/nav-support.png" alt="" className="h-10 w-10" />
              <div>
                <h3 className="text-base font-bold text-slate-900">SBS Support &amp; Sales</h3>
                <p className="text-xs text-slate-500">
                  Talk to our biometric &amp; access control specialists
                </p>
              </div>
            </div>

            {supportSent ? (
              <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-600" />
                <p className="mt-2 text-sm font-bold text-emerald-900">Request Received</p>
                <p className="mt-1 text-xs text-emerald-700">
                  Our security engineering team will reach out shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    await fetch("/api/inquiries", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: supportName,
                        email: supportEmail,
                        product: supportTopic,
                        source: "Support Callback",
                      }),
                    });
                  } catch {
                    // show confirmation even if offline
                  }
                  setSupportSent(true);
                }}
                className="mt-5 space-y-3"
              >
                <input
                  type="text"
                  required
                  value={supportName}
                  onChange={(e) => setSupportName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0b57d0] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  placeholder="Work Email"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0b57d0] focus:outline-none"
                />
                <select
                  value={supportTopic}
                  onChange={(e) => setSupportTopic(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0b57d0] focus:outline-none"
                >
                  <option value="Fingerprint">Fingerprint Access</option>
                  <option value="Face">Face Recognition</option>
                  <option value="Boom Barrier">Boom Barrier</option>
                  <option value="Turnstiles">Turnstiles</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0b57d0] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0948b0]"
                >
                  <span>Request Callback</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3 w-3 text-[#0b57d0]" /> Mon–Sat, 9AM–6PM
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3 w-3 text-[#0b57d0]" /> support@smartbiosecure.com
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
