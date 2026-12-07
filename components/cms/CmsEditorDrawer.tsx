"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { LuImage, LuSave, LuX } from "react-icons/lu";
import {
  INITIAL_MEDIA_ASSETS,
  PAGE_TABS,
  type CmsItem,
  type CmsStatus,
} from "@/lib/cms-types";

interface CmsEditorDrawerProps {
  open: boolean;
  item: CmsItem | null;
  defaultPage: CmsItem["page"];
  defaultSectionTab: string;
  onClose: () => void;
  onSave: (item: CmsItem) => void;
}

const PAGE_LABELS: Record<CmsItem["page"], string> = {
  home: "Home Page",
  about: "About Page",
  services: "Services Page",
  careers: "Careers Page",
  locations: "Locations",
};

export function CmsEditorDrawer({
  open,
  item,
  defaultPage,
  defaultSectionTab,
  onClose,
  onSave,
}: CmsEditorDrawerProps) {
  const [page, setPage] = useState<CmsItem["page"]>(defaultPage);
  const [sectionTab, setSectionTab] = useState(defaultSectionTab);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [locationOrScope, setLocationOrScope] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [status, setStatus] = useState<CmsStatus>("Published");
  const [extraText, setExtraText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (item) {
      setPage(item.page);
      setSectionTab(item.sectionTab);
      setTitle(item.title);
      setSubtitle(item.subtitle);
      setLocationOrScope(item.locationOrScope);
      setDescription(item.description);
      setImage(item.image ?? "");
      setImageAlt(item.imageAlt ?? "");
      setStatus(item.status);
      setExtraText((item.extraList ?? []).join("\n"));
    } else {
      setPage(defaultPage);
      setSectionTab(defaultSectionTab || PAGE_TABS[defaultPage][0]);
      setTitle("");
      setSubtitle("");
      setLocationOrScope("");
      setDescription("");
      setImage("");
      setImageAlt("");
      setStatus("Published");
      setExtraText("");
    }
    setError("");
  }, [item, defaultPage, defaultSectionTab, open]);

  const availableTabs = PAGE_TABS[page] ?? ["General"];

  const handlePageChange = (nextPage: CmsItem["page"]) => {
    setPage(nextPage);
    setSectionTab(PAGE_TABS[nextPage]?.[0] ?? "General");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 2) {
      setError("Title must be at least 2 characters.");
      return;
    }
    if (description.trim().length < 8) {
      setError("Description must be at least 8 characters.");
      return;
    }

    const extraList = extraText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    onSave({
      id: item?.id ?? `${page}-${Date.now()}`,
      page,
      sectionTab,
      title: title.trim(),
      subtitle: subtitle.trim() || "Kondani Holdings Group",
      locationOrScope: locationOrScope.trim() || "Lilongwe, Malawi",
      description: description.trim(),
      image: image.trim() || undefined,
      imageAlt: imageAlt.trim() || undefined,
      status,
      updatedAt: "Just now",
      extraList: extraList.length > 0 ? extraList : undefined,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-purple-deep/45 backdrop-blur-xs"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cms-drawer-title"
            className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
          >
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-brand">
              {item ? "Edit Page Content" : "Create New Content"}
            </p>
            <h2
              id="cms-drawer-title"
              className="mt-0.5 text-lg font-semibold text-foreground"
            >
              {item ? item.title : "New CMS Entry"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor sidebar"
            className="cursor-pointer rounded-full p-2 text-muted hover:bg-purple-tint hover:text-purple-brand"
          >
            <LuX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-4 overflow-y-auto p-6"
        >
          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          {/* Page & Section Tab */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cms-page"
                className="block text-xs font-medium text-foreground"
              >
                Target Page
              </label>
              <select
                id="cms-page"
                value={page}
                onChange={(e) =>
                  handlePageChange(e.target.value as CmsItem["page"])
                }
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
              >
                {(Object.keys(PAGE_LABELS) as CmsItem["page"][]).map((key) => (
                  <option key={key} value={key}>
                    {PAGE_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="cms-tab"
                className="block text-xs font-medium text-foreground"
              >
                Page Section
              </label>
              <select
                id="cms-tab"
                value={sectionTab}
                onChange={(e) => setSectionTab(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
              >
                {availableTabs.map((tab) => (
                  <option key={tab} value={tab}>
                    {tab}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="cms-title"
              className="block text-xs font-medium text-foreground"
            >
              Title / Heading *
            </label>
            <input
              id="cms-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cms-subtitle"
                className="block text-xs font-medium text-foreground"
              >
                Subsidiary / Eyebrow
              </label>
              <input
                id="cms-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Techgenius Systems Ltd"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cms-location"
                className="block text-xs font-medium text-foreground"
              >
                Location / Scope
              </label>
              <input
                id="cms-location"
                type="text"
                value={locationOrScope}
                onChange={(e) => setLocationOrScope(e.target.value)}
                placeholder="e.g. Lilongwe, Malawi"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cms-description"
              className="block text-xs font-medium text-foreground"
            >
              Description / Summary *
            </label>
            <textarea
              id="cms-description"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write clear editorial or role details..."
              className="mt-1.5 w-full resize-y rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
            />
          </div>

          {/* Image Editor & Preview */}
          <div className="rounded-2xl border border-border-subtle bg-[#f8f7fb] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-brand">
              <LuImage className="h-4 w-4" aria-hidden="true" />
              <span>Section Image &amp; Alt Text</span>
            </div>

            {image && (
              <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border-subtle bg-white">
                <Image
                  src={image}
                  alt={imageAlt || title || "Preview"}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="mt-3">
              <label
                htmlFor="cms-image-select"
                className="block text-[11px] font-medium text-foreground"
              >
                Select from Media Library or enter path
              </label>
              <select
                id="cms-image-select"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs text-foreground focus:border-purple-brand focus:outline-none"
              >
                <option value="">No image</option>
                {INITIAL_MEDIA_ASSETS.map((asset) => (
                  <option key={asset.id} value={asset.src}>
                    {asset.name} ({asset.src})
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-2.5">
              <label
                htmlFor="cms-image-alt"
                className="block text-[11px] font-medium text-foreground"
              >
                Image Alt Text
              </label>
              <input
                id="cms-image-alt"
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe image for accessibility"
                className="mt-1 w-full rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs text-foreground focus:border-purple-brand focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cms-extra"
              className="block text-xs font-medium text-foreground"
            >
              Bullet Points / Responsibilities (one per line)
            </label>
            <textarea
              id="cms-extra"
              rows={3}
              value={extraText}
              onChange={(e) => setExtraText(e.target.value)}
              placeholder="Item 1&#10;Item 2&#10;Item 3"
              className="mt-1.5 w-full resize-y rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-xs text-foreground focus:border-purple-brand focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="cms-status"
              className="block text-xs font-medium text-foreground"
            >
              Publish Status
            </label>
            <select
              id="cms-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as CmsStatus)}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-border-subtle pt-5">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-border-subtle bg-white px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-purple-brand/45"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-brand px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-purple-hover"
            >
              <LuSave className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item ? "Save Changes" : "Publish Entry"}</span>
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
