import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { PillButton } from "@/components/ui/PillButton";
import { SUBSIDIARIES } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Portfolio | Kondani Holdings Group",
  description:
    "Explore the six subsidiary pillars of Kondani Holdings Group across technology, trade, real estate, transportation, agriculture, and construction.",
};

export default function PortfolioPage() {
  return (
    <SubpageLayout>
      <PageHeader
        eyebrow="Our Portfolio"
        title="The six pillars of our group"
        description="Six specialized operating companies united under Kondani Holdings Group, delivering innovation, infrastructure, and essential services across Malawi."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SUBSIDIARIES.map((sub) => (
            <article
              key={sub.number}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-7 transition-colors hover:border-purple-brand/45"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-wider text-purple-brand">
                    {sub.number}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {sub.sector}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                  {sub.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {sub.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border-subtle pt-5 text-xs text-foreground">
                  {sub.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-brand"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-purple-brand hover:underline"
                >
                  <span>Enquire about {sub.name}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl bg-purple-brand p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Interested in partnering with our subsidiaries?
            </h2>
            <p className="mt-2 text-sm text-[#dfd7ec]">
              Connect with our group investment and commercial partnerships
              desk in Lilongwe.
            </p>
          </div>
          <PillButton variant="white" withArrow href="/contact">
            Enquire About Investment
          </PillButton>
        </div>
      </section>
    </SubpageLayout>
  );
}
