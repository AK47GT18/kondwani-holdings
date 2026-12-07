import type { Metadata } from "next";
import { BlogDirectory } from "@/components/sections/BlogDirectory";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { BLOG_POSTS } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Blog & Insights | Kondani Holdings Group",
  description:
    "Perspectives, industry updates, and strategic insights from across Kondani Holdings Group's six operating sectors in Malawi.",
};

export default function BlogPage() {
  return (
    <SubpageLayout
      heroTitle="Blog & Insights"
      heroDescription="Stories, perspectives, and industry updates from our leadership and subsidiary teams across Malawi."
      heroImageSrc="/images/hero-enterprise.jpg"
      heroImageAlt="Kondani Holdings Group headquarters"
    >
      <BlogDirectory posts={BLOG_POSTS} />
    </SubpageLayout>
  );
}
