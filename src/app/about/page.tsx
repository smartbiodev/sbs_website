import type { Metadata } from "next";
import { AboutInteractiveClient } from "@/components/AboutInteractiveClient";

export const metadata: Metadata = {
  title: "About Us | SBS Smart Biosecure Systems",
  description:
    "Engineering physical security without friction. Learn about our biometric R&D, manufacturing precision, milestones, and compliance certifications.",
};

export default function AboutPage() {
  return <AboutInteractiveClient />;
}
