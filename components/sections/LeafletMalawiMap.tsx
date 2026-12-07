"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { PresenceLocation } from "./PresenceSection";

export const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Lilongwe: { lat: -13.9626, lng: 33.7741 },
  Blantyre: { lat: -15.7861, lng: 35.0058 },
  Mzuzu: { lat: -11.4656, lng: 34.0207 },
  Zomba: { lat: -15.386, lng: 35.3188 },
  Mangochi: { lat: -14.4782, lng: 35.2645 },
};

interface LeafletMalawiMapProps {
  locations: PresenceLocation[];
  selectedCity: string | null;
  onSelectCity: (city: string) => void;
}

export function LeafletMalawiMap({
  locations,
  selectedCity,
  onSelectCity,
}: LeafletMalawiMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const markersRef = useRef<Record<string, import("leaflet").Marker>>({});
  const onSelectRef = useRef(onSelectCity);
  onSelectRef.current = onSelectCity;

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center: [-13.6, 34.3],
        zoom: 6,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
        attribution: "Map data © Google",
        maxZoom: 18,
      }).addTo(map);

      const boundsPoints: [number, number][] = [];

      for (const loc of locations) {
        const coords = CITY_COORDS[loc.city];
        if (!coords) continue;
        boundsPoints.push([coords.lat, coords.lng]);

        const icon = L.divIcon({
          className: "kondani-map-pin",
          html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-12px,-12px);cursor:pointer;">
            <span style="width:22px;height:22px;border-radius:9999px;background:#361958;border:2.5px solid #ffffff;box-shadow:0 2px 8px rgba(28,12,48,0.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:700;">${
              loc.isHeadquarters ? "★" : "•"
            }</span>
            <span style="background:#ffffff;color:#14111a;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.16);border:1px solid #e6e1ee;">${
              loc.city
            }</span>
          </div>`,
          iconSize: [120, 28],
          iconAnchor: [12, 12],
        });

        const marker = L.marker([coords.lat, coords.lng], { icon }).addTo(map);
        marker.bindTooltip(`${loc.city} — ${loc.role}`, {
          direction: "top",
          offset: [0, -10],
        });
        marker.on("click", () => {
          onSelectRef.current(loc.city);
        });

        markersRef.current[loc.city] = marker;
      }

      if (boundsPoints.length > 0) {
        map.fitBounds(boundsPoints, { padding: [36, 36] });
      }

      mapRef.current = map;
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markersRef.current = {};
    };
  }, [locations]);

  // Smoothly fly to selected city or fit all of Malawi
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!selectedCity) {
      const points = Object.values(CITY_COORDS).map(
        (c) => [c.lat, c.lng] as [number, number]
      );
      map.fitBounds(points, { padding: [36, 36], animate: true });
      return;
    }

    const coords = CITY_COORDS[selectedCity];
    if (coords) {
      map.flyTo([coords.lat, coords.lng], 12, { duration: 0.7 });
    }
  }, [selectedCity]);

  return (
    <div
      ref={containerRef}
      className="z-0 min-h-[440px] w-full flex-1 lg:min-h-[520px]"
      aria-label="Interactive map of Malawi with Kondani Holdings Group hubs"
    />
  );
}
