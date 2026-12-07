import type { Metadata } from "next";
import { StatusPageView } from "@/components/sections/StatusPageView";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Kondani Holdings Group",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <StatusPageView
      code="404"
      title="Page not found"
      description="The page you are looking for doesn't exist or another error occurred."
    />
  );
}
