import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import {
  getAllSiteContent,
  listDatabaseConnections,
  listInquiries,
  listLeads,
  listSiteContentMeta,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | SBS Smart Biosecure Systems",
  description: "Manage dynamic website content, products, blogs, and inquiries.",
};

export default function AdminPage() {
  const initialContent = getAllSiteContent();
  const initialInquiries = listInquiries();
  const initialLeads = listLeads();
  const initialSiteMeta = listSiteContentMeta();
  const initialConnections = listDatabaseConnections();

  return (
    <AdminDashboardClient
      initialContent={initialContent}
      initialInquiries={initialInquiries}
      initialLeads={initialLeads}
      initialSiteMeta={initialSiteMeta}
      initialConnections={initialConnections}
    />
  );
}
