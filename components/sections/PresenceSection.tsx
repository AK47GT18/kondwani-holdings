"use client";

import { useState } from "react";
import { LuGlobe, LuMapPin } from "react-icons/lu";

export interface PresenceLocation {
  city: string;
  role: string;
  isHeadquarters?: boolean;
  lat?: number;
  lng?: number;
}

interface PresenceSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  locations: PresenceLocation[];
}

const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Lilongwe: { lat: -13.9626, lng: 33.7741 },
  Blantyre: { lat: -15.7861, lng: 35.0058 },
  Mzuzu: { lat: -11.4656, lng: 34.0207 },
  Zomba: { lat: -15.386, lng: 35.3188 },
  Mangochi: { lat: -14.4782, lng: 35.2645 },
};

function buildGoogleMapsEmbedUrl(city: string | null): string {
  if (!city || !CITY_COORDS[city]) {
    return "https://maps.google.com/maps?q=Malawi&z=6&output=embed";
  }
  const { lat, lng } = CITY_COORDS[city];
  return `https://maps.google.com/maps?q=${lat},${lng}&z=12&output=embed`;
}

export function PresenceSection({
  id = "mapsec",
  eyebrow,
  title,
  description,
  locations,
}: PresenceSectionProps) {
  const [selectedCity, setSelectedCity] = useState<string | null>(
    locations[0]?.city ?? "Lilongwe"
  );

  const activeLocation = locations.find((l) => l.city === selectedCity);

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Narrative & Interactive City Selector Buttons */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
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
            </div>

            <div className="mt-8 space-y-2.5" role="group" aria-label="Select regional hub">
              {locations.map((loc) => {
                const isActive = selectedCity === loc.city;
                return (
                  <button
                    key={loc.city}
                    type="button"
                    onClick={() => setSelectedCity(loc.city)}
                    aria-pressed={isActive}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 ${
                      isActive
                        ? "border-purple-brand bg-purple-brand text-white shadow-sm"
                        : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          isActive
                            ? "bg-white text-purple-brand"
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
                        <p
                          className={`text-xs ${
                            isActive ? "text-[#dfd7ec]" : "text-muted"
                          }`}
                        >
                          {loc.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium ${
                        isActive ? "text-white" : "text-purple-brand"
                      }`}
                    >
                      {isActive ? "Viewing" : "Pinpoint →"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Real Interactive Map */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs">
                  <LuMapPin
                    className="h-4 w-4 text-purple-brand"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-foreground">
                    {activeLocation
                      ? `${activeLocation.city} — ${activeLocation.role}`
                      : "Malawi Operations Overview"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCity(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-purple-brand/50"
                >
                  <LuGlobe className="h-3.5 w-3.5 text-purple-brand" aria-hidden="true" />
                  <span>All of Malawi</span>
                </button>
              </div>

              <iframe
                key={selectedCity ?? "malawi-all"}
                title={
                  activeLocation
                    ? `Map of Kondani Holdings Group in ${activeLocation.city}, Malawi`
                    : "Map of Kondani Holdings Group operations across Malawi"
                }
                src={buildGoogleMapsEmbedUrl(selectedCity)}
                className="min-h-[380px] w-full flex-1 border-0 lg:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
