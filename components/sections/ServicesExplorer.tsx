"use client";

import Image from "next/image";
import { useState } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuBuilding2,
  LuCar,
  LuCheck,
  LuCpu,
  LuHardHat,
  LuMapPin,
  LuPackage,
  LuSprout,
} from "react-icons/lu";
import type { ServiceDetail } from "@/lib/kondani-data";
import { PillButton } from "../ui/PillButton";

interface ServicesExplorerProps {
  services: ServiceDetail[];
}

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

export function ServicesExplorer({ services }: ServicesExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] ?? services[0];

  if (!active) return null;

  const ActiveIcon = SECTOR_ICONS[active.sector] ?? LuBuilding2;
  const activeImage =
    SECTOR_IMAGES[active.sector] ?? "/images/card-operations.jpg";
  const nextService = services[(activeIndex + 1) % services.length];

  return (
    <div>
      {/* Horizontal Sector Tab Strip */}
      <div
        role="tablist"
        aria-label="Select a subsidiary service pillar"
        className="flex items-center gap-2.5 overflow-x-auto pb-2"
      >
        {services.map((service, index) => {
          const Icon = SECTOR_ICONS[service.sector] ?? LuBuilding2;
          const isSelected = index === activeIndex;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-medium tracking-tight transition-colors duration-150 ${
                isSelected
                  ? "border-purple-brand bg-purple-brand text-white"
                  : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{service.sector}</span>
              <span
                className={`font-mono text-[11px] ${
                  isSelected ? "text-[#dfd7ec]" : "text-muted"
                }`}
              >
                {service.number}
              </span>
            </button>
          );
        })}
      </div>

      {/* Clean Asymmetric Editorial Showcase */}
      <div
        role="tabpanel"
        key={active.slug}
        className="animate-fade-up mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left: Editorial Photo Frame */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl">
            <Image
              src={activeImage}
              alt={active.name}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-purple-deep/90 via-purple-deep/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#dfd7ec]">
                <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                <span>
                  {active.number} · {active.sector}
                </span>
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/85">
                <LuMapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Lilongwe, Blantyre, Mzuzu, Zomba &amp; Mangochi</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right: High-Whitespace Capabilities Breakdown */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-brand">
            {active.number} — {active.sector}
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {active.name}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {active.description}
          </p>

          <p className="mt-4 text-xs font-medium text-muted">
            Primary Clients:{" "}
            <span className="font-semibold text-foreground">
              {active.clientFocus}
            </span>
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                Core Capabilities
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-foreground">
                {active.highlights.map((item) => (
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
                {active.deliverables.map((del) => (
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

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
            <PillButton variant="primary" withArrow href="/contact">
              Request Proposal
            </PillButton>

            {nextService && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % services.length)
                }
                className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-purple-brand hover:underline"
              >
                <span>Next: {nextService.sector}</span>
                <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
