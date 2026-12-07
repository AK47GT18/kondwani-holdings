"use client";

import Image from "next/image";
import { useState } from "react";
import type { IconType } from "react-icons";
import {
  LuBuilding2,
  LuCar,
  LuCheck,
  LuCpu,
  LuHardHat,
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
  Technology: "/images/card-leadership.jpg",
  "General Trade": "/images/card-operations.jpg",
  "Real Estate": "/images/hero-enterprise.jpg",
  Transportation: "/images/hero-enterprise.jpg",
  Agriculture: "/images/card-operations.jpg",
  Construction: "/images/card-leadership.jpg",
};

export function ServicesExplorer({ services }: ServicesExplorerProps) {
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug ?? "");
  const active =
    services.find((s) => s.slug === activeSlug) ?? services[0];

  if (!active) return null;

  const ActiveIcon = SECTOR_ICONS[active.sector] ?? LuBuilding2;
  const activeImage = SECTOR_IMAGES[active.sector] ?? "/images/card-operations.jpg";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left: Interactive 6-Pillar Selector */}
      <div
        className="space-y-2 lg:col-span-4"
        role="tablist"
        aria-label="Select a subsidiary service pillar"
      >
        {services.map((service) => {
          const Icon = SECTOR_ICONS[service.sector] ?? LuBuilding2;
          const isSelected = service.slug === active.slug;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSlug(service.slug)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-all duration-150 ${
                isSelected
                  ? "bg-purple-brand text-white shadow-sm"
                  : "bg-white text-foreground shadow-xs hover:bg-purple-tint/40"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-white text-purple-brand"
                      : "bg-purple-tint text-purple-brand"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-tight">
                    {service.name}
                  </p>
                  <p
                    className={`text-xs ${
                      isSelected ? "text-[#dfd7ec]" : "text-muted"
                    }`}
                  >
                    {service.sector}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-xs font-semibold ${
                  isSelected ? "text-white" : "text-purple-brand/50"
                }`}
              >
                {service.number}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Rich Borderless Editorial Detail Panel */}
      <div
        role="tabpanel"
        className="overflow-hidden rounded-3xl bg-white shadow-md lg:col-span-8"
      >
        <div className="relative aspect-[16/7] w-full overflow-hidden">
          <Image
            src={activeImage}
            alt={active.name}
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-purple-deep/85 via-purple-deep/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#dfd7ec]">
                <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                <span>
                  {active.number} · {active.sector}
                </span>
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                {active.name}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-base leading-relaxed text-foreground">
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
            <span className="text-xs text-muted">
              Available across Lilongwe, Blantyre, Mzuzu, Zomba &amp; Mangochi
            </span>
            <PillButton variant="primary" withArrow href="/contact">
              Request Proposal
            </PillButton>
          </div>
        </div>
      </div>
    </div>
  );
}
