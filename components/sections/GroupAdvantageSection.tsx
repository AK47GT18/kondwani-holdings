"use client";

import Image from "next/image";
import { useState } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuHandshake,
  LuLayers,
  LuShieldCheck,
  LuTrendingUp,
} from "react-icons/lu";

interface AdvantagePillar {
  id: string;
  title: string;
  subtitle: string;
  headline: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  Icon: IconType;
}

const PILLARS: AdvantagePillar[] = [
  {
    id: "stewardship",
    title: "Majority-Stake Stewardship",
    subtitle: "Long-term alignment & board governance",
    headline: "Active ownership that builds enduring institutions",
    description:
      "We hold majority stakes across all six operating companies, pairing founder-level agility with institutional governance, financial oversight, and ethical leadership.",
    metricValue: "100%",
    metricLabel: "Malawian-Owned Group",
    image: "/images/card-leadership.jpg",
    imageAlt: "Kondani Holdings Group executive leadership reviewing strategy",
    Icon: LuShieldCheck,
  },
  {
    id: "synergies",
    title: "Cross-Sector Synergies",
    subtitle: "Six complementary industries working as one",
    headline: "One group capable of end-to-end execution",
    description:
      "Our subsidiaries reinforce each other daily — civil construction supports real estate, digital systems modernize trade and agriculture, and our fleet powers logistics.",
    metricValue: "6",
    metricLabel: "Integrated Subsidiaries",
    image: "/images/service-construction.jpg",
    imageAlt: "Construction and engineering project execution",
    Icon: LuLayers,
  },
  {
    id: "capital",
    title: "Patient Capital Discipline",
    subtitle: "Reinvesting earnings into local capacity",
    headline: "Building resilient assets across market cycles",
    description:
      "Rather than chasing short-term exits, we allocate patient capital into modern equipment, skilled Malawian talent, and sustainable infrastructure.",
    metricValue: "∞",
    metricLabel: "Long-Term Horizon",
    image: "/images/card-operations.jpg",
    imageAlt: "Sustainable infrastructure and clean operations",
    Icon: LuTrendingUp,
  },
  {
    id: "delivery",
    title: "Turnkey Institutional Delivery",
    subtitle: "Single-partner accountability at scale",
    headline: "Trusted by corporates, NGOs & public institutions",
    description:
      "Whether delivering enterprise software, commercial builds, or fleet leasing, clients benefit from unified compliance, clear SLAs, and dependable execution.",
    metricValue: "6+",
    metricLabel: "Vital Sectors Served",
    image: "/images/hero-enterprise.jpg",
    imageAlt: "Modern corporate headquarters",
    Icon: LuHandshake,
  },
];

export function GroupAdvantageSection({ id = "advantage" }: { id?: string }) {
  const [activeId, setActiveId] = useState(PILLARS[0].id);
  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Narrative & Interactive Selector */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>Why Kondani Holdings Group</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Built for scale, stewardship &amp; shared impact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              As a 100% Malawian-owned parent company, we unite six specialized
              businesses under disciplined governance, patient capital, and
              cross-sector execution.
            </p>

            <div
              className="mt-8 divide-y divide-border-subtle border-y border-border-subtle"
              role="tablist"
              aria-label="Select a group advantage pillar"
            >
              {PILLARS.map((pillar) => {
                const Icon = pillar.Icon;
                const isActive = pillar.id === active.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(pillar.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors ${
                      isActive
                        ? "text-purple-brand"
                        : "text-foreground hover:text-purple-brand"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive
                            ? "bg-purple-brand text-white"
                            : "bg-purple-tint text-purple-brand"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold tracking-tight">
                          {pillar.title}
                        </p>
                        <p className="text-xs text-muted">{pillar.subtitle}</p>
                      </div>
                    </div>

                    <LuArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "translate-x-0.5 text-purple-brand"
                          : "text-muted"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Borderless Photographic Showcase Card */}
          <div className="lg:col-span-7">
            <div
              key={active.id}
              className="animate-fade-up overflow-hidden rounded-3xl bg-white shadow-md"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-purple-deep/90 via-purple-deep/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
                  <div>
                    <p className="text-xs font-medium text-[#dfd7ec]">
                      {active.title}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                      {active.headline}
                    </h3>
                  </div>
                  <div className="hidden shrink-0 text-right sm:block">
                    <p className="text-3xl font-semibold leading-none">
                      {active.metricValue}
                    </p>
                    <p className="mt-1 text-[11px] text-[#dfd7ec]">
                      {active.metricLabel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                  {active.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
