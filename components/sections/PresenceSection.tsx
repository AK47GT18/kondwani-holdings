"use client";

import Image from "next/image";
import { useState } from "react";
import { LuArrowRight, LuCompass, LuMapPin } from "react-icons/lu";

export interface PresenceLocation {
  city: string;
  role: string;
  isHeadquarters?: boolean;
  detail?: string;
  keyAdvantage?: string;
  corridorFocus?: string;
  highlightMetric?: string;
}

interface PresenceSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  locations: PresenceLocation[];
}

const CITY_IMAGES: Record<string, string> = {
  Lilongwe: "/images/hero-enterprise.jpg",
  Blantyre: "/images/card-leadership.jpg",
  Mzuzu: "/images/card-operations.jpg",
  Zomba: "/images/hero-enterprise.jpg",
  Mangochi: "/images/card-operations.jpg",
};

export function PresenceSection({
  id = "mapsec",
  eyebrow,
  title,
  description,
  locations,
}: PresenceSectionProps) {
  const [selectedCity, setSelectedCity] = useState<string>(
    locations[0]?.city ?? "Lilongwe"
  );

  const activeLocation =
    locations.find((l) => l.city === selectedCity) ?? locations[0];
  const activeImage =
    CITY_IMAGES[activeLocation?.city ?? "Lilongwe"] ??
    "/images/hero-enterprise.jpg";

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Narrative & Clean Hub Selector */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              {description}
            </p>

            <div
              className="mt-8 divide-y divide-border-subtle border-y border-border-subtle"
              role="tablist"
              aria-label="Select regional hub"
            >
              {locations.map((loc) => {
                const isActive = selectedCity === loc.city;
                return (
                  <button
                    key={loc.city}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCity(loc.city)}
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
                        <LuMapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold tracking-tight">
                          {loc.city}
                          {loc.isHeadquarters ? " · HQ" : ""}
                        </p>
                        <p className="text-xs text-muted">{loc.role}</p>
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

          {/* Right Column: Photographic Regional Hub Showcase Card */}
          <div className="lg:col-span-7">
            {activeLocation && (
              <div
                key={activeLocation.city}
                className="animate-fade-up overflow-hidden rounded-3xl bg-white shadow-md"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={activeImage}
                    alt={`Kondani Holdings Group operations in ${activeLocation.city}, Malawi`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-purple-deep/90 via-purple-deep/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#dfd7ec]">
                      <LuMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeLocation.role}</span>
                    </p>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {activeLocation.city}, Malawi
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {activeLocation.highlightMetric && (
                    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-brand">
                      <LuCompass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeLocation.highlightMetric}</span>
                    </p>
                  )}

                  {activeLocation.detail && (
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {activeLocation.detail}
                    </p>
                  )}

                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border-subtle pt-5">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                        Operational Advantage
                      </p>
                      <p className="mt-1 text-xs font-semibold text-foreground">
                        {activeLocation.keyAdvantage}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                        Strategic Focus
                      </p>
                      <p className="mt-1 text-xs font-semibold text-foreground">
                        {activeLocation.corridorFocus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
