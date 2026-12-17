"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BLOG_POSTS, FEATURED_BLOG_POST, type BlogPost } from "@/data/blogs";

const CATEGORIES = [
  "All Articles",
  "Biometrics",
  "Access Architecture",
  "Firmware & Security",
  "Case Studies",
] as const;

export function BlogClient({
  featuredPost = FEATURED_BLOG_POST,
  posts = BLOG_POSTS,
}: {
  featuredPost?: BlogPost;
  posts?: BlogPost[];
}) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All Articles");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleArticles =
    activeCategory === "All Articles"
      ? posts
      : posts.filter((a) => a.category === activeCategory);

  return (
    <main className="bg-[#F7F9FC] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-center">
          <h1 className="font-[family-name:var(--font-poppins)] text-[28px] font-semibold leading-normal tracking-[0] text-[#0B1B2F] sm:text-[32px]">
            VeroGate Blog
          </h1>
          <p className="max-w-[497px] font-[family-name:var(--font-poppins)] text-[14px] font-medium leading-normal text-[#536178] sm:text-[15px]">
            Field notes on biometric security, OSDP v2 deployment, and physical access architecture.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="no-scrollbar mt-7 flex flex-nowrap items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 font-[family-name:var(--font-poppins)] text-[12px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#0041B8] text-white"
                    : "border border-[#CBD5E1] bg-white text-[#11253E] hover:border-[#0052CC] hover:text-[#0052CC]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Article Card */}
        <article className="mt-8 grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white shadow-[0_2px_12px_rgba(11,27,47,0.04)] lg:grid-cols-12">
          <Link
            href={`/blogs/${featuredPost.slug}`}
            className="block h-[260px] bg-slate-900 sm:h-[320px] lg:col-span-6 lg:h-[340px]"
          >
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </Link>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[#003FB1]">
                  Featured • {featuredPost.category}
                </span>
                <span className="font-mono text-[12px] font-medium text-[#434654]">
                  {featuredPost.date}
                </span>
              </div>
              <Link href={`/blogs/${featuredPost.slug}`}>
                <h2 className="mt-3 font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-[1.3] text-[#191B23] transition-colors hover:text-[#0041B8] sm:text-[26px]">
                  {featuredPost.title}
                </h2>
              </Link>
              <p className="mt-3 font-[family-name:var(--font-poppins)] text-[14px] leading-[1.6] text-[#434654]">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <span className="font-mono text-[12px] font-medium text-[#434654]">
                {featuredPost.readTime} • Engineering Team
              </span>
              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="rounded-full bg-[#0041B8] px-5 py-2 font-[family-name:var(--font-poppins)] text-[12px] font-medium text-white transition-colors hover:bg-[#003399]"
              >
                Read Article
              </Link>
            </div>
          </div>
        </article>

        {/* 3x2 Article Grid */}
        <div className="mt-8 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between gap-[24px] overflow-hidden bg-white shadow-[0_2px_12px_rgba(11,27,47,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(11,27,47,0.08)]"
            >
              <Link
                href={`/blogs/${article.slug}`}
                className="block h-[240px] w-full overflow-hidden bg-slate-200 sm:h-[260px]"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="px-[24px]">
                  <div className="flex min-h-[18px] items-center justify-between gap-2">
                    <span className="text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#003FB1]">
                      {article.category}
                    </span>
                    <span className="font-mono text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#434654]">
                      {article.date}
                    </span>
                  </div>

                  <Link href={`/blogs/${article.slug}`}>
                    <h3 className="mt-3 text-[20px] font-semibold leading-[28px] tracking-[0] text-[#191B23] transition-colors group-hover:text-[#003FB1]">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-[14px] font-normal leading-[20px] tracking-[0] text-[#434654]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex min-h-[57px] items-center justify-between border-t border-slate-100 px-[24px] pb-[24px] pt-[12px]">
                  <Link
                    href={`/blogs/${article.slug}`}
                    className="text-[14px] font-medium text-[#003FB1] hover:underline"
                  >
                    Read More
                  </Link>
                  <span className="font-mono text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#434654]">
                    {article.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Engineering & Firmware Bulletins Subscribe Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[10px] bg-gradient-to-r from-[#1472FF] via-[#0B57D0] to-[#003EC3] px-8 py-8 text-white shadow-lg sm:px-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-white sm:text-[22px]">
              Engineering &amp; Firmware Bulletins
            </h2>
            <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[13px] text-blue-100">
              Monthly release notes, OSDP advisories, and deployment guides for security integrators.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-[13px] font-medium text-white">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              <span>Subscribed to engineering bulletins</span>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!email.trim()) return;
                try {
                  await fetch("/api/inquiries", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      name: "Newsletter Subscriber",
                      email: email.trim(),
                      source: "Blog Newsletter",
                    }),
                  });
                } catch {
                  // ignore network error in UI
                }
                setSubscribed(true);
              }}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-[42px] w-full rounded-full bg-white px-5 font-[family-name:var(--font-poppins)] text-[13px] text-[#0B1B2F] placeholder:text-slate-400 outline-none sm:w-[260px]"
              />
              <button
                type="submit"
                className="h-[42px] shrink-0 cursor-pointer rounded-full border border-white/60 px-6 font-[family-name:var(--font-poppins)] text-[13px] font-medium text-white transition-colors hover:bg-white/15"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
