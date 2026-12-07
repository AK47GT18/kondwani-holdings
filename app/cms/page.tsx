import type { Metadata } from "next";
import { CmsDashboard } from "@/components/cms/CmsDashboard";

export const metadata: Metadata = {
  title: "CMS Dashboard | Kondani Holdings Group",
  description:
    "Manage Kondani Holdings Group services, job listings, locations, projects, and site content.",
};

export default function CmsDashboardPage() {
  return <CmsDashboard />;
}
