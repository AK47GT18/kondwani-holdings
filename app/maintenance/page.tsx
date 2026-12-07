import type { Metadata } from "next";
import { StatusPageView } from "@/components/sections/StatusPageView";

export const metadata: Metadata = {
  title: "Site Under Maintenance | Kondani Holdings Group",
  description:
    "Kondani Holdings Group is currently performing scheduled maintenance. Reach us via social media or email.",
};

export default function MaintenancePage() {
  return (
    <StatusPageView
      variant="maintenance"
      title="Site is Under maintenance"
      description="You can still reach us at our social media accounts or send us an email directly."
    />
  );
}
