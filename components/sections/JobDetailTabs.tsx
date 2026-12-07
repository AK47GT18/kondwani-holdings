"use client";

import { useState } from "react";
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
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                isSelected
                  ? "border-purple-brand bg-purple-brand text-white"
                  : "border-border-subtle bg-white text-foreground hover:border-purple-brand/45"
              }`}
            >
              <span>{tab.label}</span>
              <span className={isSelected ? "text-[#dfd7ec]" : "text-muted"}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-6">
        <ul className="space-y-3 text-sm leading-relaxed text-foreground">
          {activeItems.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <LuCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-purple-brand"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
