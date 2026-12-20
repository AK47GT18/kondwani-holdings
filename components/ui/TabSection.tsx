"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { PillButton } from "./PillButton";

export interface TabItem {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

interface TabSectionProps {
  tabs: TabItem[];
  ariaLabel?: string;
}

export function TabSection({
  tabs,
  ariaLabel = "Company overview",
}: TabSectionProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = tabs.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      if (nextTab) {
        setActiveId(nextTab.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div>
      {/* Pill Tablist — single row, horizontally scrollable on narrow viewports */}
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex items-center gap-2.5 overflow-x-auto pb-2"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeId;
          const tabId = `${baseId}-tab-${tab.id}`;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-xs font-medium tracking-tight transition-colors duration-200 ${
                isSelected
                  ? "border-purple-brand text-white"
                  : "border-border-subtle bg-white text-foreground hover:border-purple-brand/40 hover:bg-purple-tint/40"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={`${baseId}-active-pill`}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-purple-brand"
                />
              )}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="relative z-10 h-1.5 w-1.5 rounded-full bg-white"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="mt-10 sm:mt-14">
        {tabs.map((tab) => {
          const isSelected = tab.id === activeId;
          const tabId = `${baseId}-tab-${tab.id}`;
          return (
            <div
              key={tab.id}
              role="tabpanel"
              aria-labelledby={tabId}
              hidden={!isSelected}
              tabIndex={isSelected ? 0 : undefined}
              className="focus-visible:outline-none"
            >
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-purple-brand"
                    />
                    <span>{tab.eyebrow}</span>
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-foreground sm:text-3xl lg:text-[2.2rem]">
                    {tab.headline}
                  </h2>
                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
                    {tab.description}
                  </p>
                  <div className="mt-7">
                    <PillButton variant="outline" href={tab.ctaHref}>
                      {tab.ctaLabel}
                    </PillButton>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
