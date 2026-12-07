"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { LuArrowRight, LuCompass, LuGlobe, LuMapPin } from "react-icons/lu";
import type { PresenceLocation } from "./PresenceSection";

const LeafletMalawiMap = dynamic(
  () => import("./LeafletMalawiMap").then((m) => m.LeafletMalawiMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[440px] w-full flex-1 items-center justify-center bg-[#f8f7fb] text-xs text-muted lg:min-h-[520px]">
        Loading interactive Malawi map...
      </div>
    ),
  }
);

interface MalawiMapSectionProps {
  id?: string;
  locations: PresenceLocation[];
}

export function MalawiMapSection({
  id = "malawi-presence",
  locations,
}: MalawiMapSectionProps) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const activeLocation = selectedCity
    ? locations.find((l) => l.city === selectedCity) ?? locations[0]
    : locations[0];

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-purple-brand"
            />
            <span>Our Presence Across Malawi</span>
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Click any hub or map pin to explore
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            Kondani Holdings Group operates across five strategic hubs spanning
            Northern, Central, and Southern Malawi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Clickable Hub Buttons + Active Hub Detail Card */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"
              role="tablist"
              aria-label="Malawi regional hubs"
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
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                      isActive
                        ? "border-purple-brand bg-purple-brand text-white shadow-sm"
                        : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <LuMapPin
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-white" : "text-purple-brand"
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold">
                          {loc.city}
                          {loc.isHeadquarters ? " ★" : ""}
                        </p>
                        <p
                          className={`text-[11px] ${
                            isActive ? "text-[#dfd7ec]" : "text-muted"
                          }`}
                        >
                          {loc.role}
                        </p>
                      </div>
                    </div>
                    <LuArrowRight
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive ? "text-white" : "text-muted"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {activeLocation && (
              <div className="rounded-2xl border border-border-subtle bg-white p-5">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-brand">
                  <LuCompass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeLocation.highlightMetric}</span>
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {activeLocation.city}, Malawi
                </h3>
                {activeLocation.detail && (
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {activeLocation.detail}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Real Multi-Pin Interactive Map of Malawi */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs">
                  <LuMapPin
                    className="h-4 w-4 text-purple-brand"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-foreground">
                    {selectedCity
                      ? `${selectedCity} — ${activeLocation?.role ?? ""}`
                      : "All of Malawi — 5 Regional Hubs"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCity(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-purple-brand/50"
                >
                  <LuGlobe
                    className="h-3.5 w-3.5 text-purple-brand"
                    aria-hidden="true"
                  />
                  <span>Full Malawi Map</span>
                </button>
              </div>

              <LeafletMalawiMap
                locations={locations}
                selectedCity={selectedCity}
                onSelectCity={setSelectedCity}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
