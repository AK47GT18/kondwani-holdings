"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuBell,
  LuBuilding2,
  LuDownload,
  LuExternalLink,
  LuEye,
  LuFileText,
  LuGlobe,
  LuHouse,
  LuImage,
  LuInfo,
  LuLayoutGrid,
  LuLayoutList,
  LuLogOut,
  LuMapPin,
  LuPencil,
  LuPlus,
  LuSearch,
  LuSettings,
  LuTrash2,
  LuUserCheck,
  LuUsers,
} from "react-icons/lu";
import {
  INITIAL_APPLICATIONS,
  INITIAL_CMS_ITEMS,
  INITIAL_CMS_USERS,
  INITIAL_MEDIA_ASSETS,
  INITIAL_SITE_SETTINGS,
  PAGE_TABS,
  type CmsApplication,
  type CmsItem,
  type CmsMediaAsset,
  type CmsPageId,
  type CmsSiteSettings,
  type CmsUser,
} from "@/lib/cms-types";
import { CmsApplicationDrawer } from "./CmsApplicationDrawer";
import { CmsConfirmModal } from "./CmsConfirmModal";
import { CmsEditorDrawer } from "./CmsEditorDrawer";
import {
  MediaLibraryPanel,
  SiteSettingsPanel,
  UserManagementPanel,
} from "./CmsSettingsPanels";

const STORAGE_KEYS = {
  items: "kondani_cms_items_v2",
  media: "kondani_cms_media_v2",
  users: "kondani_cms_users_v2",
  apps: "kondani_cms_apps_v2",
  settings: "kondani_cms_settings_v2",
};

interface SidebarGroup {
  groupLabel: string;
  links: { id: CmsPageId; label: string; Icon: IconType }[];
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    groupLabel: "Overview",
    links: [{ id: "overview", label: "Dashboard", Icon: LuLayoutGrid }],
  },
  {
    groupLabel: "Website Pages",
    links: [
      { id: "home", label: "Home Page", Icon: LuHouse },
      { id: "about", label: "About Us", Icon: LuInfo },
      { id: "services", label: "Services", Icon: LuBuilding2 },
      { id: "careers", label: "Careers & Jobs", Icon: LuUserCheck },
      { id: "locations", label: "Locations", Icon: LuMapPin },
    ],
  },
  {
    groupLabel: "Assets & System",
    links: [
      { id: "media", label: "Media & Images", Icon: LuImage },
      { id: "settings", label: "Site Settings", Icon: LuSettings },
      { id: "users", label: "User Management", Icon: LuUsers },
    ],
  },
];

const MOBILE_NAV: { id: CmsPageId; label: string; Icon: IconType }[] = [
  { id: "overview", label: "Home", Icon: LuLayoutGrid },
  { id: "services", label: "Pages", Icon: LuBuilding2 },
  { id: "careers", label: "Jobs", Icon: LuUserCheck },
  { id: "media", label: "Media", Icon: LuImage },
  { id: "settings", label: "Settings", Icon: LuSettings },
];

export function CmsDashboard() {
  const [activeNav, setActiveNav] = useState<CmsPageId>("overview");
  const [activeSectionTab, setActiveSectionTab] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const [items, setItems] = useState<CmsItem[]>(INITIAL_CMS_ITEMS);
  const [media, setMedia] = useState<CmsMediaAsset[]>(INITIAL_MEDIA_ASSETS);
  const [users, setUsers] = useState<CmsUser[]>(INITIAL_CMS_USERS);
  const [applications, setApplications] =
    useState<CmsApplication[]>(INITIAL_APPLICATIONS);
  const [settings, setSettings] =
    useState<CmsSiteSettings>(INITIAL_SITE_SETTINGS);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsItem | null>(null);
  const [selectedApplication, setSelectedApplication] =
    useState<CmsApplication | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: "item" | "user";
    id: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    try {
      const sItems = window.localStorage.getItem(STORAGE_KEYS.items);
      if (sItems) setItems(JSON.parse(sItems) as CmsItem[]);
      const sMedia = window.localStorage.getItem(STORAGE_KEYS.media);
      if (sMedia) setMedia(JSON.parse(sMedia) as CmsMediaAsset[]);
      const sUsers = window.localStorage.getItem(STORAGE_KEYS.users);
      if (sUsers) setUsers(JSON.parse(sUsers) as CmsUser[]);
      const sApps = window.localStorage.getItem(STORAGE_KEYS.apps);
      if (sApps) setApplications(JSON.parse(sApps) as CmsApplication[]);
      const sSettings = window.localStorage.getItem(STORAGE_KEYS.settings);
      if (sSettings) setSettings(JSON.parse(sSettings) as CmsSiteSettings);
    } catch {
      // ignore storage errors
    }
  }, []);

  const saveItems = (next: CmsItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(next));
    } catch {}
  };

  const handleSelectNav = (id: CmsPageId) => {
    setActiveNav(id);
    setSearchQuery("");
    if (
      id === "home" ||
      id === "about" ||
      id === "services" ||
      id === "careers" ||
      id === "locations"
    ) {
      setActiveSectionTab(PAGE_TABS[id][0]);
    } else {
      setActiveSectionTab("");
    }
  };

  const isContentPage =
    activeNav === "home" ||
    activeNav === "about" ||
    activeNav === "services" ||
    activeNav === "careers" ||
    activeNav === "locations";

  const pageTabs = isContentPage ? PAGE_TABS[activeNav] : [];
  const currentTab = activeSectionTab || pageTabs[0] || "";

  const pageItems = useMemo(() => {
    if (!isContentPage) return [];
    return items.filter((item) => {
      if (item.page !== activeNav) return false;
      if (currentTab && item.sectionTab !== currentTab) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.locationOrScope.toLowerCase().includes(q)
      );
    });
  }, [items, activeNav, isContentPage, currentTab, searchQuery]);

  const counts = useMemo(() => {
    return {
      jobs: items.filter((i) => i.page === "careers").length,
      services: items.filter(
        (i) => i.page === "services" && i.sectionTab === "Six Subsidiaries"
      ).length,
      locations: items.filter((i) => i.page === "locations").length,
      published: items.filter((i) => i.status === "Published").length,
    };
  }, [items]);

  const handleSaveItem = (saved: CmsItem) => {
    const exists = items.some((i) => i.id === saved.id);
    const next = exists
      ? items.map((i) => (i.id === saved.id ? saved : i))
      : [saved, ...items];
    saveItems(next);
    setDrawerOpen(false);
    setEditingItem(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === "item") {
      saveItems(items.filter((i) => i.id !== deleteTarget.id));
    } else {
      const nextUsers = users.filter((u) => u.id !== deleteTarget.id);
      setUsers(nextUsers);
      try {
        window.localStorage.setItem(
          STORAGE_KEYS.users,
          JSON.stringify(nextUsers)
        );
      } catch {}
    }
    setDeleteTarget(null);
  };

  const updateApplicationStage = (
    id: string,
    stage: CmsApplication["stage"]
  ) => {
    const next = applications.map((a) => (a.id === id ? { ...a, stage } : a));
    setApplications(next);
    if (selectedApplication?.id === id) {
      setSelectedApplication({ ...selectedApplication, stage });
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.apps, JSON.stringify(next));
    } catch {}
  };

  const handleExportApplicationsCsv = () => {
    const header = [
      "Candidate",
      "Email",
      "Phone",
      "Role",
      "Subsidiary",
      "Stage",
      "Submitted",
      "Documents",
    ].join(",");
    const rows = applications.map((a) =>
      [
        `"${a.applicantName}"`,
        `"${a.email}"`,
        `"${a.phone}"`,
        `"${a.roleTitle}"`,
        `"${a.subsidiary}"`,
        `"${a.stage}"`,
        `"${a.submittedAt}"`,
        `"${a.documents.join(" | ")}"`,
      ].join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "kondani_job_applications.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadJobBrief = (item: CmsItem) => {
    const lines = [
      `KONDANI HOLDINGS GROUP — JOB LISTING BRIEF`,
      `Title: ${item.title}`,
      `Subsidiary: ${item.subtitle}`,
      `Location / Type: ${item.locationOrScope}`,
      `Status: ${item.status}`,
      ``,
      `Summary:`,
      item.description,
      ``,
      ...(item.extraList?.length
        ? [`Responsibilities:`, ...item.extraList.map((r) => `- ${r}`)]
        : []),
    ].join("\n");
    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${item.title.replace(/\s+/g, "_")}_Brief.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen bg-[#f8f7fb] pb-20 text-foreground md:pb-0">
      {/* Expanded Desktop Left Sidebar (w-72) */}
      <aside className="hidden w-72 shrink-0 flex-col justify-between border-r border-border-subtle bg-white p-6 md:flex">
        <div>
          <Link href="/" className="flex items-center gap-3 px-1 py-1">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-border-subtle">
              <Image
                src="/images/kondani-logo.jpg"
                alt="Kondani Holdings Group"
                fill
                sizes="40px"
                className="rounded-full object-contain"
              />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-foreground">
                Kondani CMS
              </p>
              <p className="text-[11px] text-muted">Group Content Portal</p>
            </div>
          </Link>

          <nav aria-label="CMS Navigation" className="mt-8 space-y-6">
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.groupLabel}>
                <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  {group.groupLabel}
                </p>
                <div className="mt-2 space-y-1">
                  {group.links.map(({ id, label, Icon }) => {
                    const active = activeNav === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelectNav(id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                          active
                            ? "bg-purple-brand text-white"
                            : "text-foreground/80 hover:bg-purple-tint/60 hover:text-purple-brand"
                        }`}
                      >
                        <span className="inline-flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                        {id === "careers" && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-purple-tint text-purple-brand"
                            }`}
                          >
                            {counts.jobs}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="space-y-1 border-t border-border-subtle pt-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium text-muted hover:bg-purple-tint/60 hover:text-purple-brand"
          >
            <LuExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>View Live Site</span>
          </Link>
          <Link
            href="/cms/login"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium text-muted hover:bg-red-50 hover:text-red-600"
          >
            <LuLogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border-subtle bg-white px-5 py-3.5 sm:px-8">
          <div className="relative w-full max-w-sm">
            <LuSearch
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search section content..."
              aria-label="Search CMS content"
              className="w-full rounded-xl border border-border-subtle bg-[#f8f7fb] py-2 pl-10 pr-4 text-xs text-foreground placeholder:text-muted/70 focus:border-purple-brand focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingItem(null);
                setDrawerOpen(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-purple-hover"
            >
              <LuPlus className="h-4 w-4" aria-hidden="true" />
              <span>Create New</span>
            </button>

            <span
              aria-hidden="true"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-muted sm:inline-flex"
            >
              <LuBell className="h-4 w-4" />
            </span>

            <div className="hidden items-center gap-2.5 border-l border-border-subtle pl-3 lg:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-tint text-xs font-semibold text-purple-brand">
                KA
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Kondani Admin
                </p>
                <p className="text-[11px] text-muted">{settings.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main View Area */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-5 sm:p-8">
          {/* 1. OVERVIEW DASHBOARD (Clean Executive Summary, NOT everything dumped) */}
          {activeNav === "overview" && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                  Dashboard Overview
                </h1>
                <p className="mt-1 text-xs text-muted">
                  Manage pages, sections, job listings, media assets, and
                  company settings from one place.
                </p>
              </div>

              {/* 3 KPI Summary Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-border-subtle bg-white p-5">
                  <p className="text-xs font-medium text-muted">
                    Published Sections
                  </p>
                  <div className="mt-3 flex items-baseline justify-between">
                    <p className="text-3xl font-semibold text-foreground">
                      {counts.published}
                    </p>
                    <span className="rounded-full bg-purple-tint px-2.5 py-0.5 text-[11px] font-semibold text-purple-brand">
                      5 Pages Live
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-white p-5">
                  <p className="text-xs font-medium text-muted">
                    Active Job Listings
                  </p>
                  <div className="mt-3 flex items-baseline justify-between">
                    <p className="text-3xl font-semibold text-purple-brand">
                      {counts.jobs}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectNav("careers")}
                      className="cursor-pointer text-xs font-semibold text-purple-brand hover:underline"
                    >
                      Manage Jobs →
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-white p-5">
                  <p className="text-xs font-medium text-muted">
                    Candidate Applications
                  </p>
                  <div className="mt-3 flex items-baseline justify-between">
                    <p className="text-3xl font-semibold text-foreground">
                      {applications.length}
                    </p>
                    <span className="text-xs text-muted">
                      {media.length} Media Assets
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Page Shortcuts */}
              <div>
                <h2 className="text-sm font-semibold text-foreground">
                  Jump to Page Sections
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {(
                    [
                      {
                        id: "home",
                        title: "Home Page",
                        desc: "Hero slides, 4 key stats, and Who We Are tabs",
                        Icon: LuHouse,
                      },
                      {
                        id: "about",
                        title: "About Us",
                        desc: "Vision & Mission, Featured Projects, and Core Values",
                        Icon: LuInfo,
                      },
                      {
                        id: "services",
                        title: "Services",
                        desc: "Six operating subsidiaries, delivery steps, and FAQs",
                        Icon: LuBuilding2,
                      },
                      {
                        id: "careers",
                        title: "Careers & Job Listings",
                        desc: "Manage open roles and review applicant submissions",
                        Icon: LuUserCheck,
                      },
                      {
                        id: "media",
                        title: "Media & Images",
                        desc: "Replace photos and update accessibility alt text",
                        Icon: LuImage,
                      },
                      {
                        id: "settings",
                        title: "Settings & Users",
                        desc: "Company email, HQ location, social links, and 2FA",
                        Icon: LuGlobe,
                      },
                    ] as const
                  ).map(({ id, title, desc, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectNav(id)}
                      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 text-left transition-all hover:border-purple-brand/45 hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-tint text-purple-brand">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <LuArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-purple-brand" />
                      </div>
                      <div className="mt-4">
                        <h3 className="text-sm font-semibold text-foreground">
                          {title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. PAGE-BY-PAGE SECTION TABS (Home, About, Services, Careers, Locations) */}
          {isContentPage && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-semibold capitalize tracking-tight text-foreground">
                    {activeNav === "careers"
                      ? "Careers & Job Listings"
                      : `${activeNav} Page`}
                  </h1>
                  <p className="mt-1 text-xs text-muted">
                    Select a section tab below to edit, add, or remove content.
                  </p>
                </div>

                {currentTab !== "Applications" && (
                  <div className="inline-flex items-center rounded-xl border border-border-subtle bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                        viewMode === "list"
                          ? "bg-purple-brand text-white"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <LuLayoutList className="h-3.5 w-3.5" />
                      <span>List</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                        viewMode === "grid"
                          ? "bg-purple-brand text-white"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <LuLayoutGrid className="h-3.5 w-3.5" />
                      <span>Grid</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Section Tabs for the Current Page */}
              <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-4">
                {pageTabs.map((tab) => {
                  const active = currentTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveSectionTab(tab)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-purple-brand text-white"
                          : "bg-white text-muted hover:text-purple-brand"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Special Sub-View: Candidate Applications inside Careers */}
              {activeNav === "careers" && currentTab === "Applications" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-muted">
                      Click <strong className="text-foreground">View &amp; Download</strong> to inspect a candidate&apos;s CV, Cover Letter, and Certificates.
                    </p>
                    <button
                      type="button"
                      onClick={handleExportApplicationsCsv}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-4 py-2 text-xs font-medium text-foreground hover:border-purple-brand hover:text-purple-brand"
                    >
                      <LuDownload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Export CSV</span>
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-border-subtle bg-[#f8f7fb] text-[11px] font-semibold uppercase tracking-wider text-muted">
                            <th className="px-5 py-3.5">Candidate</th>
                            <th className="px-5 py-3.5">Role &amp; Subsidiary</th>
                            <th className="px-5 py-3.5">Attachments</th>
                            <th className="px-5 py-3.5">Stage</th>
                            <th className="px-5 py-3.5 text-right">
                              View / Download
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-subtle">
                          {applications.map((app) => (
                            <tr key={app.id} className="hover:bg-purple-tint/20">
                              <td className="px-5 py-4">
                                <p className="font-semibold text-foreground">
                                  {app.applicantName}
                                </p>
                                <p className="text-[11px] text-muted">
                                  {app.email} · {app.phone}
                                </p>
                              </td>
                              <td className="px-5 py-4">
                                <p className="font-medium text-foreground">
                                  {app.roleTitle}
                                </p>
                                <p className="text-[11px] text-purple-brand">
                                  {app.subsidiary}
                                </p>
                              </td>
                              <td className="px-5 py-4">
                                <div className="flex flex-wrap gap-1.5">
                                  {app.documents.map((doc) => (
                                    <span
                                      key={doc}
                                      className="inline-flex items-center gap-1 rounded-md bg-purple-tint/60 px-2 py-0.5 text-[11px] text-purple-brand"
                                    >
                                      <LuFileText className="h-3 w-3" />
                                      {doc}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <select
                                  value={app.stage}
                                  aria-label={`Stage for ${app.applicantName}`}
                                  onChange={(e) =>
                                    updateApplicationStage(
                                      app.id,
                                      e.target.value as CmsApplication["stage"]
                                    )
                                  }
                                  className="rounded-lg border border-border-subtle bg-white px-2.5 py-1 text-xs font-medium text-foreground focus:border-purple-brand focus:outline-none"
                                >
                                  <option value="New">New</option>
                                  <option value="Shortlisted">Shortlisted</option>
                                  <option value="Interview">Interview</option>
                                  <option value="Archived">Archived</option>
                                </select>
                              </td>
                              <td className="px-5 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedApplication(app)}
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-tint px-3.5 py-1.5 text-xs font-semibold text-purple-brand transition-colors hover:bg-purple-brand hover:text-white"
                                >
                                  <LuEye className="h-3.5 w-3.5" />
                                  <span>View &amp; Download</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : viewMode === "list" ? (
                <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-border-subtle bg-[#f8f7fb] text-[11px] font-semibold uppercase tracking-wider text-muted">
                          <th className="px-5 py-3.5">Title &amp; Image</th>
                          <th className="px-5 py-3.5">Subsidiary / Eyebrow</th>
                          <th className="px-5 py-3.5">Scope / Location</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle">
                        {pageItems.map((item) => (
                          <tr
                            key={item.id}
                            className="transition-colors hover:bg-purple-tint/20"
                          >
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                {item.image && (
                                  <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-border-subtle">
                                    <Image
                                      src={item.image}
                                      alt={item.imageAlt || item.title}
                                      fill
                                      sizes="56px"
                                      className="object-cover"
                                    />
                                  </span>
                                )}
                                <div>
                                  <p className="font-semibold text-foreground">
                                    {item.title}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-muted">
                                    Updated {item.updatedAt}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-4 text-muted">
                              {item.subtitle}
                            </td>
                            <td className="px-5 py-4 text-muted">
                              {item.locationOrScope}
                            </td>
                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  item.status === "Published"
                                    ? "bg-purple-tint text-purple-brand"
                                    : "bg-zinc-100 text-zinc-600"
                                }`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                {activeNav === "careers" && (
                                  <>
                                    <Link
                                      href={`/careers/${item.id.replace(/^job-/, "")}`}
                                      aria-label={`View ${item.title}`}
                                      title="View live job listing"
                                      className="rounded-lg p-2 text-muted hover:bg-purple-tint hover:text-purple-brand"
                                    >
                                      <LuExternalLink className="h-3.5 w-3.5" />
                                    </Link>
                                    <button
                                      type="button"
                                      onClick={() => handleDownloadJobBrief(item)}
                                      aria-label={`Download brief for ${item.title}`}
                                      title="Download job brief"
                                      className="cursor-pointer rounded-lg p-2 text-muted hover:bg-purple-tint hover:text-purple-brand"
                                    >
                                      <LuDownload className="h-3.5 w-3.5" />
                                    </button>
                                  </>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingItem(item);
                                    setDrawerOpen(true);
                                  }}
                                  aria-label={`Edit ${item.title}`}
                                  className="cursor-pointer rounded-lg p-2 text-muted hover:bg-purple-tint hover:text-purple-brand"
                                >
                                  <LuPencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDeleteTarget({
                                      kind: "item",
                                      id: item.id,
                                      title: item.title,
                                    })
                                  }
                                  aria-label={`Delete ${item.title}`}
                                  className="cursor-pointer rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
                                >
                                  <LuTrash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {pageItems.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-white"
                    >
                      <div>
                        {item.image && (
                          <div className="relative aspect-[16/9] w-full">
                            <Image
                              src={item.image}
                              alt={item.imageAlt || item.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-purple-brand">
                              {item.sectionTab}
                            </span>
                            <span className="rounded-full bg-purple-tint px-2.5 py-0.5 text-[10px] font-semibold text-purple-brand">
                              {item.status}
                            </span>
                          </div>
                          <h3 className="mt-2.5 text-base font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-muted">
                            {item.subtitle}
                          </p>
                          <p className="mt-2 line-clamp-2 text-xs text-muted">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-border-subtle px-5 py-3 text-xs">
                        <span className="truncate text-muted">
                          {item.locationOrScope}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingItem(item);
                              setDrawerOpen(true);
                            }}
                            className="cursor-pointer rounded-lg p-1.5 text-muted hover:bg-purple-tint hover:text-purple-brand"
                          >
                            <LuPencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                kind: "item",
                                id: item.id,
                                title: item.title,
                              })
                            }
                            className="cursor-pointer rounded-lg p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                          >
                            <LuTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. MEDIA & IMAGES */}
          {activeNav === "media" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                  Media &amp; Images
                </h1>
                <p className="mt-1 text-xs text-muted">
                  Replace site photography, preview assets, and update
                  accessibility alt text.
                </p>
              </div>
              <MediaLibraryPanel
                assets={media}
                onUpdateAsset={(updated) => {
                  const next = media.map((m) =>
                    m.id === updated.id ? updated : m
                  );
                  setMedia(next);
                  try {
                    window.localStorage.setItem(
                      STORAGE_KEYS.media,
                      JSON.stringify(next)
                    );
                  } catch {}
                }}
              />
            </div>
          )}

          {/* 4. SITE SETTINGS */}
          {activeNav === "settings" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                  Site Settings
                </h1>
                <p className="mt-1 text-xs text-muted">
                  Configure group email, headquarters address, phone, operating
                  hours, and social links.
                </p>
              </div>
              <SiteSettingsPanel
                settings={settings}
                onSave={(next) => {
                  setSettings(next);
                  try {
                    window.localStorage.setItem(
                      STORAGE_KEYS.settings,
                      JSON.stringify(next)
                    );
                  } catch {}
                }}
              />
            </div>
          )}

          {/* 5. USER MANAGEMENT */}
          {activeNav === "users" && (
            <UserManagementPanel
              users={users}
              onAddUser={(user) => {
                const next = [...users, user];
                setUsers(next);
                try {
                  window.localStorage.setItem(
                    STORAGE_KEYS.users,
                    JSON.stringify(next)
                  );
                } catch {}
              }}
              onToggle2FA={(id) => {
                const next = users.map((u) =>
                  u.id === id
                    ? { ...u, twoFactorEnabled: !u.twoFactorEnabled }
                    : u
                );
                setUsers(next);
                try {
                  window.localStorage.setItem(
                    STORAGE_KEYS.users,
                    JSON.stringify(next)
                  );
                } catch {}
              }}
              onRequestDelete={(u) =>
                setDeleteTarget({
                  kind: "user",
                  id: u.id,
                  title: u.name,
                })
              }
            />
          )}
        </main>
      </div>

      {/* Responsive Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile CMS navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-border-subtle bg-white px-2 py-2 md:hidden"
      >
        {MOBILE_NAV.map(({ id, label, Icon }) => {
          const active = activeNav === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectNav(id)}
              className={`flex flex-1 cursor-pointer flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium ${
                active ? "text-purple-brand" : "text-muted"
              }`}
            >
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right-Hand Slide-Over Editor Sidebar */}
      <CmsEditorDrawer
        open={drawerOpen}
        item={editingItem}
        defaultPage={isContentPage ? activeNav : "careers"}
        defaultSectionTab={currentTab || "Job Listings"}
        onClose={() => {
          setDrawerOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
      />

      {/* Candidate Application Viewer & Document Downloader */}
      <CmsApplicationDrawer
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
        onStageChange={updateApplicationStage}
      />

      {/* Delete Confirmation Modal */}
      <CmsConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.title ?? ""}"?`}
        description="This action will remove the selected entry from your CMS workspace."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
