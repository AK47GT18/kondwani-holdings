import type { Metadata } from "next";
import { CareersDirectory } from "@/components/sections/CareersDirectory";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { CAREER_OPENINGS } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Careers | Kondani Holdings Group",
  description:
    "Explore career opportunities across Kondani Holdings Group's six Malawian subsidiaries in technology, construction, agriculture, real estate, mobility, and trade.",
};

export default function CareersPage() {
  return (
    <SubpageLayout
      heroTitle="Careers"
      heroDescription="Join a 100% Malawian-owned multisectoral group shaping technology, infrastructure, real estate, and agriculture across the nation."
      heroImageSrc="/images/card-leadership.jpg"
      heroImageAlt="Kondani Holdings Group team collaborating in Lilongwe"
    >
      <CareersDirectory openings={CAREER_OPENINGS} />
    </SubpageLayout>
  );
}
