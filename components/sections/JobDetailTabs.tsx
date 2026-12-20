"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { LuCheck } from "react-icons/lu";

interface JobDetailTabsProps {
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export function JobDetailTabs({
  responsibilities,
  requirements,
  benefits,
}: JobDetailTabsProps) {
  const [activeTab, setActiveTab] = useState<
    "responsibilities" | "requirements" | "benefits"
  >("responsibilities");
  const baseId = useId();
  const prefersReduced = useReducedMotion();

  const tabs = [
    {
      id: "responsibilities" as const,
      label: "Responsibilities",
      count: responsibilities.length,
    },
    {
      id: "requirements" as const,
      label: "Requirements",
      count: requirements.length,
    },
    {
      id: "benefits" as const,
      label: "Benefits",
      count: benefits.length,
    },
  ];

  const activeItems =
    activeTab === "responsibilities"
      ? responsibilities
      : activeTab === "requirements"
        ? requirements
        : benefits;

  return (
    <div className="border-t border-border-subtle pt-8">
      <div
        role="tablist"
        aria-label="Job criteria sections"
        className="flex flex-wrap items-center gap-2"
      >
        {tabs.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                isSelected
                  ? "border-purple-brand text-white"
                  : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={`${baseId}-job-pill`}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-purple-brand"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              <span
                className={`relative z-10 ${
                  isSelected ? "text-[#dfd7ec]" : "text-muted"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-6">
        <motion.ul
          key={activeTab}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3 text-sm leading-relaxed text-foreground"
        >
          {activeItems.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <LuCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-purple-brand"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
