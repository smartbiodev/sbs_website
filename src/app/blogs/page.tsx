import type { Metadata } from "next";
import { BlogClient } from "@/components/BlogClient";
import { getAllSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "VeroGate Blog | SBS Smart Biosecure Systems",
  description:
    "Field notes on biometric security, OSDP v2 deployment, and physical access architecture.",
};

export default function BlogsPage() {
  const cms = getAllSiteContent();
  return (
    <BlogClient
      featuredPost={cms.blogsPage.featuredPost}
      posts={cms.blogsPage.posts}
    />
  );
}
