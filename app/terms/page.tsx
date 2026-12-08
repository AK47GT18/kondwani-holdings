import type { Metadata } from "next";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { SITE_INFO } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Terms & Conditions | Kondani Holdings Group",
  description:
    "Terms and Conditions governing the use of the Kondani Holdings Group website and corporate digital services.",
};

const TERMS_SECTIONS = [
  {
    number: "01",
    title: "Acceptance of Terms",
    body: "By accessing and using the Kondani Holdings Group website, you agree to be bound by these Terms & Conditions and all applicable laws and regulations of the Republic of Malawi. If you do not agree with any part of these terms, please discontinue use of this website.",
  },
  {
    number: "02",
    title: "Corporate Scope & Subsidiaries",
    body: "Kondani Holdings Group operates as a multisectoral parent company overseeing Techgenius Systems Ltd, Kondani Tradings & General Dealers, Kondani Real Estate, Kondani Car Hire, Kondani Farms, and Kondani Construction & Tiyeni Ltd. Specific commercial engagements, service-level agreements, and procurement contracts are governed by separate written agreements with the respective operating subsidiary.",
  },
  {
    number: "03",
    title: "Intellectual Property",
    body: "All trademarks, logos, brand marks, editorial content, photography, and architectural designs published on this website are the intellectual property of Kondani Holdings Group or its licensors. No material may be reproduced, distributed, or republished for commercial purposes without prior written consent.",
  },
  {
    number: "04",
    title: "Acceptable Use & Enquiries",
    body: "You agree to use our enquiry and career submission forms strictly for lawful business, investment, supplier, or employment communications. Automated scraping, unauthorized access attempts, or submission of misleading information is strictly prohibited.",
  },
  {
    number: "05",
    title: "Accuracy & Limitation of Liability",
    body: "While we strive to keep all group information, service capabilities, and regional presence details accurate and current, content on this website is provided for general informational purposes. Kondani Holdings Group shall not be liable for any indirect or consequential loss arising from reliance on website materials.",
  },
  {
    number: "06",
    title: "Governing Law & Contact",
    body: `These Terms & Conditions are governed by the laws of the Republic of Malawi. Questions regarding these terms may be directed to our Lilongwe headquarters at ${SITE_INFO.email}.`,
  },
];

export default function TermsPage() {
  return (
    <SubpageLayout
      heroTitle="Terms & Conditions"
      heroDescription="The terms governing access to and use of Kondani Holdings Group's website and digital channels."
      heroImageSrc="/images/hero-enterprise.jpg"
      heroImageAlt="Kondani Holdings Group headquarters"
    >
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-medium text-muted">
          Last updated: December <CurrentYear /> · Lilongwe, Malawi
        </p>

        <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
          {TERMS_SECTIONS.map((section) => (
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
