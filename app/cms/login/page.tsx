import type { Metadata } from "next";
import { CmsAuthFlow } from "@/components/cms/CmsAuthFlow";

export const metadata: Metadata = {
  title: "CMS Login | Kondani Holdings Group",
  description:
    "Sign in to the Kondani Holdings Group Content Management System.",
};

export default function CmsLoginPage() {
  return <CmsAuthFlow />;
}
