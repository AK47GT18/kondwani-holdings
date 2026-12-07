"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  LuDownload,
  LuEye,
  LuFileText,
  LuMail,
  LuPhone,
  LuX,
} from "react-icons/lu";
import type { CmsApplication } from "@/lib/cms-types";

interface CmsApplicationDrawerProps {
  application: CmsApplication | null;
  onClose: () => void;
  onStageChange: (id: string, stage: CmsApplication["stage"]) => void;
}

function triggerTextDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function CmsApplicationDrawer({
  application,
  onClose,
  onStageChange,
}: CmsApplicationDrawerProps) {
  const [previewDoc, setPreviewDoc] = useState<string | null>(null);

  const buildDocContent = (docName: string) => {
    if (!application) return "";
    return [
      `KONDANI HOLDINGS GROUP — CANDIDATE DOCUMENT`,
      `==========================================`,
      `Document: ${docName}`,
      `Candidate: ${application.applicantName}`,
      `Email: ${application.email}`,
      `Phone: ${application.phone}`,
      `Role Applied: ${application.roleTitle}`,
      `Subsidiary: ${application.subsidiary}`,
      `Submitted: ${application.submittedAt}`,
      `Current Stage: ${application.stage}`,
      ``,
      `[Static CMS Preview Document — Ready for Backend Storage Integration]`,
    ].join("\n");
  };

  const handleDownloadAll = () => {
    if (!application) return;
    const combined = application.documents
      .map((doc) => buildDocContent(doc))
      .join("\n\n------------------------------------------\n\n");
    triggerTextDownload(
      `${application.applicantName.replace(/\s+/g, "_")}_Application_Pack.txt`,
      combined
    );
  };

  return (
    <AnimatePresence>
      {application && (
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
            aria-labelledby="app-drawer-title"
            className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
          >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-brand">
              Candidate Application
            </p>
            <h2
              id="app-drawer-title"
              className="mt-0.5 text-lg font-semibold text-foreground"
            >
              {application.applicantName}
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              {application.roleTitle} · {application.subsidiary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setPreviewDoc(null);
              onClose();
            }}
            aria-label="Close application drawer"
            className="cursor-pointer rounded-full p-2 text-muted hover:bg-purple-tint hover:text-purple-brand"
          >
            <LuX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Contact & Stage */}
          <div className="rounded-2xl border border-border-subtle bg-[#f8f7fb] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1.5 text-xs">
                <p className="flex items-center gap-2 text-foreground">
                  <LuMail className="h-3.5 w-3.5 text-purple-brand" />
                  <a
                    href={`mailto:${application.email}`}
                    className="hover:underline"
                  >
                    {application.email}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-muted">
                  <LuPhone className="h-3.5 w-3.5 text-purple-brand" />
                  <span>{application.phone}</span>
                </p>
              </div>

              <div>
                <label
                  htmlFor="drawer-stage"
                  className="block text-[10px] font-semibold uppercase tracking-wider text-muted"
                >
                  Hiring Stage
                </label>
                <select
                  id="drawer-stage"
                  value={application.stage}
                  onChange={(e) =>
                    onStageChange(
                      application.id,
                      e.target.value as CmsApplication["stage"]
                    )
                  }
                  className="mt-1 rounded-lg border border-border-subtle bg-white px-3 py-1.5 text-xs font-semibold text-purple-brand focus:border-purple-brand focus:outline-none"
                >
                  <option value="New">New</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview">Interview</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>
          </div>

          {/* Attached Documents with View & Download */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                Submitted Documents ({application.documents.length})
              </h3>
              <button
                type="button"
                onClick={handleDownloadAll}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-purple-brand hover:underline"
              >
                <LuDownload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download All</span>
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {application.documents.map((doc) => {
                const isViewing = previewDoc === doc;
                return (
                  <div
                    key={doc}
                    className="rounded-xl border border-border-subtle bg-white p-3.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-tint text-purple-brand">
                          <LuFileText className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {doc}
                          </p>
                          <p className="text-[11px] text-muted">
                            Submitted {application.submittedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(isViewing ? null : doc)}
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                            isViewing
                              ? "bg-purple-brand text-white"
                              : "bg-purple-tint/60 text-purple-brand hover:bg-purple-tint"
                          }`}
                        >
                          <LuEye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isViewing ? "Hide" : "View"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            triggerTextDownload(
                              `${application.applicantName.replace(/\s+/g, "_")}_${doc}.txt`,
                              buildDocContent(doc)
                            )
                          }
                          aria-label={`Download ${doc}`}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border-subtle px-2.5 py-1.5 text-[11px] font-medium text-foreground hover:border-purple-brand hover:text-purple-brand"
                        >
                          <LuDownload
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>

                    {isViewing && (
                      <pre className="mt-3 max-h-48 overflow-auto rounded-lg bg-[#f8f7fb] p-3 font-mono text-[11px] leading-relaxed text-foreground">
                        {buildDocContent(doc)}
                      </pre>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border-subtle px-6 py-4">
          <button
            type="button"
            onClick={() => {
              setPreviewDoc(null);
              onClose();
            }}
            className="cursor-pointer rounded-full border border-border-subtle px-3.5 py-1.5 text-xs font-medium text-foreground"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownloadAll}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-brand px-4 py-1.5 text-xs font-medium text-white hover:bg-purple-hover"
          >
            <LuDownload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Full Pack</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
