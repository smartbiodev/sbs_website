import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Share2 } from "lucide-react";
import { getAllSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cms = getAllSiteContent();
  const allPosts = [cms.blogsPage.featuredPost, ...cms.blogsPage.posts];
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found | VeroGate Blog" };
  }
  return {
    title: `${post.title} | VeroGate Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cms = getAllSiteContent();
  const allPosts = [cms.blogsPage.featuredPost, ...cms.blogsPage.posts];
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const nextPost = allPosts.find((p) => p.slug === post.nextSlug) ?? allPosts[0];
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const initials = post.author
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <main className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-poppins)] text-[12px] text-[#536178]"
        >
          <Link href="/blogs" className="hover:text-[#0041B8] hover:underline">
            Blog
          </Link>
          <span>›</span>
          <Link href="/blogs" className="hover:text-[#0041B8] hover:underline">
            {post.category}
          </Link>
          <span>›</span>
          <span className="font-medium text-[#11253E]">{post.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#DCE8FF] px-3 py-1 font-[family-name:var(--font-poppins)] text-[11px] font-medium text-[#0041B8]">
              {post.category}
            </span>
            <span className="font-mono text-[12px] text-[#536178]">
              {post.date} • {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 max-w-[780px] font-[family-name:var(--font-poppins)] text-[28px] font-bold leading-[1.2] tracking-[0] text-[#0B1B2F] sm:text-[36px] lg:text-[40px]">
            {post.title}
          </h1>

          <p className="mt-4 max-w-[680px] font-[family-name:var(--font-poppins)] text-[15px] leading-[1.6] text-[#536178] sm:text-[16px]">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0041B8] font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-white">
                {initials}
              </div>
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#11253E]">
                  {post.author}
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[12px] text-[#536178]">
                  {post.authorRole}
                </p>
              </div>
            </div>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#11253E] transition-colors hover:border-[#0041B8] hover:text-[#0041B8]"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </Link>
          </div>
        </header>

        {/* Featured Hero Image */}
        <div className="mt-8 overflow-hidden rounded-[12px] bg-slate-900">
          <img
            src={post.image}
            alt={post.title}
            className="h-[260px] w-full object-cover sm:h-[380px] lg:h-[460px]"
          />
        </div>

        {/* 2-Column Body + Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Article Content */}
          <article className="space-y-8 font-[family-name:var(--font-poppins)] text-[15px] leading-[1.75] text-[#434654] lg:col-span-8">
            <p>{post.intro}</p>

            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[20px] font-semibold text-[#0B1B2F] sm:text-[22px]">
                  {section.heading}
                </h2>
                <p className="mt-3">{section.body}</p>

                {section.benchmark && (
                  <div className="mt-5 rounded-[8px] border border-[#E2E8F0] bg-[#F7F9FC] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0052CC]">
                      Benchmark Summary
                    </p>
                    <p className="mt-1.5 text-[14px] font-semibold text-[#11253E]">
                      {section.benchmark}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_12px_rgba(11,27,47,0.04)]">
              <p className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#0052CC]">
                Featured Hardware
              </p>
              <div className="mt-3 flex h-40 items-center justify-center rounded-[6px] bg-[#F6F8FB] p-4">
                <img
                  src="/images/device-bioentryx.png"
                  alt="CoreNode C400"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#11253E]">
                CoreNode C400
              </h3>
              <p className="mt-1 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.55] text-[#536178]">
                4-door IP controller with 100,000 offline credentials and OSDP v2.
              </p>
              <Link
                href="/products"
                className="mt-4 flex h-[38px] w-full items-center justify-center rounded-full bg-[#0041B8] font-[family-name:var(--font-poppins)] text-[12px] font-medium text-white transition-colors hover:bg-[#003399]"
              >
                View Specifications
              </Link>
            </div>

            <Link
              href={`/blogs/${nextPost.slug}`}
              className="block rounded-[8px] border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#0041B8]"
            >
              <p className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#536178]">
                Next Article
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-snug text-[#11253E]">
                {nextPost.title}
              </h3>
              <p className="mt-2 font-mono text-[12px] text-[#536178]">
                {nextPost.readTime}
              </p>
            </Link>
          </aside>
        </div>

        {/* Related Reading */}
        <section className="mt-14 border-t border-[#E2E8F0] pt-12">
          <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-[#0B1B2F] sm:text-[24px]">
            Related Reading
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {relatedPosts.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between gap-[20px] overflow-hidden border border-[#E2E8F0] bg-white shadow-[0_2px_12px_rgba(11,27,47,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(11,27,47,0.08)]"
              >
                <Link
                  href={`/blogs/${article.slug}`}
                  className="block h-[220px] w-full overflow-hidden bg-slate-200"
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
                      <span className="text-[12px] font-normal text-[#003FB1]">
                        {article.category}
                      </span>
                      <span className="font-mono text-[13px] font-medium text-[#434654]">
                        {article.date}
                      </span>
                    </div>

                    <Link href={`/blogs/${article.slug}`}>
                      <h3 className="mt-3 text-[18px] font-semibold leading-[26px] text-[#191B23] transition-colors group-hover:text-[#003FB1]">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="mt-2 text-[14px] font-normal leading-[20px] text-[#434654]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex min-h-[52px] items-center justify-between border-t border-slate-100 px-[24px] pb-[20px] pt-[12px]">
                    <Link
                      href={`/blogs/${article.slug}`}
                      className="text-[14px] font-medium text-[#003FB1] hover:underline"
                    >
                      Read More
                    </Link>
                    <span className="font-mono text-[13px] font-medium text-[#434654]">
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
