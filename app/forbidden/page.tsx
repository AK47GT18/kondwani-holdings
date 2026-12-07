import type { Metadata } from "next";
import { StatusPageView } from "@/components/sections/StatusPageView";

export const metadata: Metadata = {
  title: "403 — Access Restricted | Kondani Holdings Group",
  description: "You do not have permission to access this resource.",
};

export default function ForbiddenPage() {
  return (
    <StatusPageView
      code="403"
      title="Access restricted"
      description="You don't have permission to view this resource."
    />
  );
}
