import type { Metadata } from "next";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { SITE_INFO } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Privacy Policy | Kondani Holdings Group",
  description:
    "How Kondani Holdings Group collects, uses, and protects personal and corporate information submitted through our website.",
};

const PRIVACY_SECTIONS = [
  {
    number: "01",
    title: "Information We Collect",
    body: "When you submit an enquiry or career interest through our website, we may collect your full name, organization name, email address, phone number, area of interest, and message details voluntarily provided by you.",
  },
  {
    number: "02",
    title: "How We Use Your Information",
    body: "We use submitted information strictly to respond to investment, partnership, supplier, client service, or recruitment enquiries, and to route your request to the appropriate subsidiary within Kondani Holdings Group.",
  },
  {
    number: "03",
    title: "Information Sharing & Confidentiality",
    body: "We do not sell, rent, or trade your personal information to third parties. Information may be shared internally with authorized teams across our six Malawian subsidiaries solely to fulfill your request, or where required by applicable law.",
  },
  {
    number: "04",
    title: "Data Security & Retention",
    body: "We maintain appropriate technical and organizational safeguards to protect submitted information against unauthorized access, loss, or misuse, and retain enquiry records only for as long as necessary for legitimate business or legal purposes.",
  },
  {
    number: "05",
    title: "External Links & Embedded Maps",
    body: "Our website includes embedded map views and links to external social media platforms. Interaction with third-party services is subject to the respective privacy policies of those providers.",
  },
  {
    number: "06",
    title: "Your Rights & Privacy Contact",
    body: `You may request access to, correction of, or deletion of personal information you have shared with us at any time by contacting ${SITE_INFO.email} or writing to ${SITE_INFO.headquarters}.`,
  },
];

export default function PrivacyPage() {
  return (
    <SubpageLayout
      heroTitle="Privacy Policy"
      heroDescription="Our commitment to protecting the privacy and confidentiality of visitors, partners, and applicants."
      heroImageSrc="/images/card-leadership.jpg"
      heroImageAlt="Kondani Holdings Group governance and privacy"
    >
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-medium text-muted">
          Last updated: December <CurrentYear /> · Lilongwe, Malawi
        </p>

        <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
          {PRIVACY_SECTIONS.map((section) => (
            <article key={section.number} className="py-8">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-purple-brand">
                  {section.number}
                </span>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {section.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </SubpageLayout>
  );
}
