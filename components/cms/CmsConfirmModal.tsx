"use client";

import { useEffect, useRef } from "react";
import { LuTrash2, LuX } from "react-icons/lu";

interface CmsConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function CmsConfirmModal({
  open,
  title,
  description,
  onCancel,
  onConfirm,
}: CmsConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onCancel}
      aria-labelledby="cms-confirm-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border-subtle bg-white p-6 text-foreground shadow-2xl backdrop:bg-purple-deep/60 backdrop:backdrop-blur-xs"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <LuTrash2 className="h-5 w-5" aria-hidden="true" />
        </span>

        <button
          type="button"
          onClick={onCancel}
          aria-label="Close confirmation"
          className="cursor-pointer rounded-full p-1.5 text-muted hover:bg-purple-tint hover:text-purple-brand"
        >
          <LuX className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <h2
        id="cms-confirm-title"
        className="mt-4 text-lg font-semibold tracking-tight text-foreground"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-full border border-border-subtle bg-white px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-purple-brand/45"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="cursor-pointer rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
        >
          Confirm Delete
        </button>
      </div>
    </dialog>
  );
}
