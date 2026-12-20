import type { Metadata } from "next";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  LuBuilding2,
  LuCar,
  LuCheck,
  LuChevronDown,
  LuCpu,
  LuHardHat,
  LuMapPin,
  LuPackage,
  LuSprout,
} from "react-icons/lu";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import {
  CurtainReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { PillButton } from "@/components/ui/PillButton";
import { SUBSIDIARIES } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Services & Capabilities | Kondani Holdings Group",
  description:
    "Explore the specialized services offered across Kondani Holdings Group's six operating companies in technology, trade, real estate, transport, agriculture, and construction.",
};

const SECTOR_ICONS: Record<string, IconType> = {
  Technology: LuCpu,
  "General Trade": LuPackage,
  "Real Estate": LuBuilding2,
  Transportation: LuCar,
  Agriculture: LuSprout,
  Construction: LuHardHat,
};

const SECTOR_IMAGES: Record<string, string> = {
  Technology: "/images/service-technology.jpg",
  "General Trade": "/images/service-trade.jpg",
  "Real Estate": "/images/service-realestate.jpg",
  Transportation: "/images/service-carhire.jpg",
  Agriculture: "/images/service-farms.jpg",
  Construction: "/images/service-construction.jpg",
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
    question:
      "Do you work with public institutions, NGOs, and private enterprises?",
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
      {/* 1. Six Alternating Editorial Service Sections */}
      <div className="divide-y divide-border-subtle">
        {SUBSIDIARIES.map((service, index) => {
          const Icon = SECTOR_ICONS[service.sector] ?? LuBuilding2;
          const imageSrc =
            SECTOR_IMAGES[service.sector] ?? "/images/card-operations.jpg";
          const isReversed = index % 2 === 1;

          return (
            <section
              id={service.slug}
              key={service.slug}
              className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Editorial Photo Frame with Curtain Reveal */}
                <CurtainReveal
                  direction={isReversed ? "right" : "left"}
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl shadow-md">
                    <Image
                      src={imageSrc}
                      alt={`${service.name} — ${service.sector}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-purple-deep/85 via-purple-deep/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="inline-flex items-center gap-2 text-xs font-medium text-[#dfd7ec]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {service.number} · {service.sector}
                        </span>
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-white/85">
                        <LuMapPin
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Lilongwe, Blantyre, Mzuzu, Zomba &amp; Mangochi</span>
                      </p>
                    </div>
                  </div>
                </CurtainReveal>

                {/* High-Whitespace Capabilities Breakdown */}
                <Reveal
                  variant={isReversed ? "left" : "right"}
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-brand">
                    {service.number} — {service.sector}
                  </p>
                  <h2 className="mt-2 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                    {service.name}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <p className="mt-4 text-xs font-medium text-muted">
                    Primary Clients:{" "}
                    <span className="font-semibold text-foreground">
                      {service.clientFocus}
                    </span>
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 sm:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                        Core Capabilities
                      </h3>
                      <ul className="mt-3.5 space-y-2.5 text-sm text-foreground">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <LuCheck
                              className="mt-1 h-4 w-4 shrink-0 text-purple-brand"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                        Key Deliverables
                      </h3>
                      <ul className="mt-3.5 space-y-2.5 text-sm text-muted">
                        {service.deliverables.map((del) => (
                          <li key={del} className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-purple-brand"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8">
                    <PillButton variant="primary" withArrow href="/contact">
                      Request Proposal
                    </PillButton>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* 2. Architectural 3-Step Delivery Framework */}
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

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {DELIVERY_STEPS.map((item) => (
              <StaggerItem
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
              </StaggerItem>
            ))}
          </StaggerGrid>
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
