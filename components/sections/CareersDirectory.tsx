"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { StaggerGrid, StaggerItem } from "../ui/MotionPrimitives";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  LuArrowRight,
  LuClock,
  LuMapPin,
  LuSearch,
  LuSlidersHorizontal,
  LuX,
} from "react-icons/lu";
import type { CareerOpening } from "@/lib/kondani-data";

interface CareersDirectoryProps {
  openings: CareerOpening[];
}

export function CareersDirectory({ openings }: CareersDirectoryProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [selectedLocation, setSelectedLocation] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setFilterOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const departments = useMemo(() => {
    const counts = new Map<string, number>();
    for (const role of openings) {
      counts.set(role.department, (counts.get(role.department) ?? 0) + 1);
    }
    return [
      { name: "All", count: openings.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [openings]);

  const locations = useMemo(() => {
    const unique = new Set<string>();
    for (const role of openings) {
      unique.add(role.location);
    }
    return ["All", ...Array.from(unique)];
  }, [openings]);

  const filtered = useMemo(() => {
    return openings.filter((role) => {
      const matchesDept =
        selectedDepartment === "All" || role.department === selectedDepartment;
      const matchesLoc =
        selectedLocation === "All" || role.location === selectedLocation;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.subsidiary.toLowerCase().includes(q) ||
        role.location.toLowerCase().includes(q) ||
        role.summary.toLowerCase().includes(q);
      return matchesDept && matchesLoc && matchesQuery;
    });
  }, [openings, selectedDepartment, selectedLocation, query]);

  const activeFilterCount =
    (selectedDepartment !== "All" ? 1 : 0) +
    (selectedLocation !== "All" ? 1 : 0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      {/* Top Search & Filter Pop-up Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <LuSearch
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, subsidiary, or city..."
            aria-label="Search open roles"
            className="w-full rounded-full border border-border-subtle bg-white py-2.5 pl-10 pr-4 text-xs text-foreground placeholder:text-muted/60 focus:border-purple-brand focus:outline-none"
          />
        </div>

        <div ref={filterRef} className="relative">
          <button
            type="button"
            onClick={() => setFilterOpen((prev) => !prev)}
            aria-expanded={filterOpen}
            aria-haspopup="dialog"
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
              activeFilterCount > 0 || filterOpen
                ? "border-purple-brand bg-purple-brand text-white"
                : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
            }`}
          >
            <LuSlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filter Roles</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-purple-brand">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Animated Filter Pop-up Panel */}
          <AnimatePresence>
            {filterOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                role="dialog"
                aria-label="Filter career openings"
                className="absolute left-0 z-30 mt-2 w-72 rounded-2xl border border-border-subtle bg-white p-5 shadow-xl sm:left-auto sm:right-0 sm:w-80"
              >
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                  Filter Openings
                </p>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  aria-label="Close filter panel"
                  className="cursor-pointer rounded-full p-1 text-muted hover:bg-purple-tint hover:text-purple-brand"
                >
                  <LuX className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold text-foreground">
                  Department
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {departments.map((dept) => {
                    const active = selectedDepartment === dept.name;
                    return (
                      <button
                        key={dept.name}
                        type="button"
                        onClick={() => setSelectedDepartment(dept.name)}
                        className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                          active
                            ? "bg-purple-brand font-medium text-white"
                            : "bg-white text-foreground hover:bg-purple-tint/50"
                        }`}
                      >
                        <span className="truncate">{dept.name}</span>
                        <span
                          className={`ml-1 text-[11px] ${
                            active ? "text-[#dfd7ec]" : "text-muted"
                          }`}
                        >
                          {dept.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 border-t border-border-subtle pt-4">
                <p className="text-xs font-semibold text-foreground">
                  Location
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {locations.map((loc) => {
                    const active = selectedLocation === loc;
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setSelectedLocation(loc)}
                        className={`cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors ${
                          active
                            ? "border-purple-brand bg-purple-brand font-medium text-white"
                            : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
                        }`}
                      >
                        {loc}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDepartment("All");
                    setSelectedLocation("All");
                  }}
                  className="cursor-pointer font-medium text-muted hover:text-purple-brand"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  className="cursor-pointer rounded-full bg-purple-brand px-4 py-1.5 font-semibold text-white hover:bg-purple-hover"
                >
                  Apply ({filtered.length})
                </button>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      {/* Minimal Pure-White Career Cards — Title & Brief Description Only */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl bg-white p-12 text-center shadow-sm">
          <p className="text-sm font-medium text-foreground">
            No open roles match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDepartment("All");
              setSelectedLocation("All");
              setQuery("");
            }}
            className="mt-3 cursor-pointer text-xs font-semibold text-purple-brand hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((role) => (
            <StaggerItem key={role.id}>
              <Link
                href={`/careers/${role.id}`}
                className="group flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-purple-brand">
                    {role.subsidiary}
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <LuClock className="h-3 w-3" aria-hidden="true" />
                    {role.type}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground group-hover:text-purple-brand">
                  {role.title}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {role.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <LuMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {role.location}
                </span>

                <span className="inline-flex items-center gap-1 font-semibold text-purple-brand">
                  <span>View Role</span>
                  <LuArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </section>
  );
}
