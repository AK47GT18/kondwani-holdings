import type { Metadata } from "next";
import { LuChevronDown } from "react-icons/lu";
import { ServicesExplorer } from "@/components/sections/ServicesExplorer";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { SUBSIDIARIES } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Services & Capabilities | Kondani Holdings Group",
  description:
    "Explore the specialized services offered across Kondani Holdings Group's six operating companies in technology, trade, real estate, transport, agriculture, and construction.",
};

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Scoping",
    description:
      "We align with your leadership or procurement team to define technical specifications, compliance requirements, and delivery milestones.",
  },
  {
    step: "02",
    title: "Dedicated Subsidiary Execution",
    description:
      "Our sector specialists execute with modern equipment, institutional governance, and group-backed resources across Malawi.",
  },
  {
    step: "03",
    title: "Ongoing Stewardship & SLA",
    description:
      "Continuous maintenance, transparent reporting, and cross-sector support protect your investment long after handover.",
  },
];

const SERVICE_FAQS = [
  {
    question: "Can we engage multiple Kondani subsidiaries under one contract?",
    answer:
      "Yes. Our group commercial desk frequently coordinates integrated packages—such as civil construction, commercial leasing, IT infrastructure, and corporate fleet mobility—under a unified relationship.",
  },
  {
    question: "Where do your service teams operate?",
    answer:
      "We are headquartered in Lilongwe with active regional teams in Blantyre, Mzuzu, Zomba, and Mangochi, enabling rapid mobilization nationwide and across Southern Africa.",
  },
  {
    question: "Do you work with public institutions, NGOs, and private enterprises?",
    answer:
      "Yes. All six operating companies maintain full regulatory, tax, and procurement compliance to serve government ministries, diplomatic missions, NGOs, and private corporations.",
  },
  {
    question: "How do we request a proposal or tender submission?",
    answer:
      "Reach out through our Contact Us page specifying your area of interest, and the relevant subsidiary lead will respond within one business day.",
  },
];

export default function ServicesPage() {
  return (
    <SubpageLayout
      heroTitle="Our Services"
      heroDescription="Integrated capabilities across six vital industries — technology, trade, real estate, transportation, agriculture, and construction."
      heroImageSrc="/images/card-operations.jpg"
      heroImageAlt="Kondani Holdings Group industrial and technology operations"
    >
      {/* 1. Interactive Hub-and-Spoke Sector Explorer */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-purple-brand"
            />
            <span>Capabilities Explorer</span>
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Select a subsidiary to explore its capabilities
          </h2>
        </div>

        <ServicesExplorer services={SUBSIDIARIES} />
      </section>

      {/* 2. Architectural 3-Step Delivery Framework (No heavy boxes) */}
      <section className="border-t border-border-subtle bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>How We Deliver</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              From scoping to long-term stewardship
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-purple-brand pt-6"
              >
                <span className="font-mono text-xs font-semibold text-purple-brand">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Clean FAQ Accordion */}
      <section className="border-t border-border-subtle bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-purple-brand"
                />
                <span>Common Questions</span>
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground">
                Working with Kondani Holdings Group
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Key details on procurement, multi-sector engagement, and
                regional delivery.
              </p>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-8">
              {SERVICE_FAQS.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-foreground">
                    <span>{faq.question}</span>
                    <LuChevronDown
                      className="h-4 w-4 shrink-0 text-purple-brand transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
