import type { Metadata } from "next";
import { PresenceSection } from "@/components/sections/PresenceSection";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { PRESENCE_LOCATIONS } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Our Presence | Kondani Holdings Group",
  description:
    "Rooted in Malawi across Lilongwe, Blantyre, Mzuzu, Zomba, and Mangochi with regional growth ambitions across Southern Africa.",
};

export default function PresencePage() {
  return (
    <SubpageLayout
      heroTitle="Our Presence"
      heroDescription="Rooted in Malawi across five major economic corridors, with strategic ambitions for regional expansion across Southern Africa."
      heroImageSrc="/images/hero-enterprise.jpg"
      heroImageAlt="Kondani Holdings Group regional presence"
    >
      <PresenceSection
        eyebrow="National Footprint"
        title="Five strategic hubs across Malawi"
        description="Our operating companies serve public institutions, commercial enterprises, and communities across Northern, Central, and Southern Malawi."
        locations={PRESENCE_LOCATIONS}
      />

      <section className="border-t border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            Regional Operations Breakdown
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRESENCE_LOCATIONS.map((loc) => (
              <article
                key={loc.city}
                className="rounded-2xl border border-border-subtle bg-white p-6"
              >
                <p className="text-xs font-medium text-purple-brand">
                  {loc.role}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {loc.city}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {loc.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
