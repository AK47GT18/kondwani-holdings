"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  LuCircleCheck,
  LuMail,
  LuMapPin,
  LuPencil,
  LuPhone,
  LuPlus,
  LuSave,
  LuShieldCheck,
  LuTrash2,
  LuUpload,
  LuX,
} from "react-icons/lu";
import type {
  CmsMediaAsset,
  CmsSiteSettings,
  CmsUser,
} from "@/lib/cms-types";

/* -------------------------------------------------------------------------- */
/* 1. MEDIA LIBRARY PANEL                                                     */
/* -------------------------------------------------------------------------- */

interface MediaLibraryPanelProps {
  assets: CmsMediaAsset[];
  onUpdateAsset: (asset: CmsMediaAsset) => void;
}

export function MediaLibraryPanel({
  assets,
  onUpdateAsset,
}: MediaLibraryPanelProps) {
  const [editing, setEditing] = useState<CmsMediaAsset | null>(null);
  const [altText, setAltText] = useState("");
  const [previewSrc, setPreviewSrc] = useState("");

  const startEdit = (asset: CmsMediaAsset) => {
    setEditing(asset);
    setAltText(asset.alt);
    setPreviewSrc(asset.src);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    onUpdateAsset({
      ...editing,
      alt: altText.trim() || editing.alt,
      src: previewSrc || editing.src,
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => (
          <article
            key={asset.id}
            className="overflow-hidden rounded-2xl border border-border-subtle bg-white"
          >
            <div className="relative aspect-[16/10] w-full bg-[#f8f7fb]">
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {asset.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-purple-brand">
                    {asset.usedIn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startEdit(asset)}
                  aria-label={`Edit ${asset.name}`}
                  className="cursor-pointer rounded-lg p-1.5 text-muted hover:bg-purple-tint hover:text-purple-brand"
                >
                  <LuPencil className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 line-clamp-1 text-[11px] text-muted">
                Alt: {asset.alt}
              </p>
              <p className="mt-1 font-mono text-[10px] text-muted">
                {asset.dimensions}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Right Slide-Over Image Editor */}
      {editing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-purple-deep/45 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl"
          >
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-brand">
                    Edit Media Asset
                  </p>
                  <h3 className="text-lg font-semibold text-foreground">
                    {editing.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="cursor-pointer rounded-full p-2 text-muted hover:bg-purple-tint"
                >
                  <LuX className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-subtle">
                <Image
                  src={previewSrc || editing.src}
                  alt={altText}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground">
                  Replace Image File (Local Preview)
                </label>
                <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-purple-brand/40 bg-purple-tint/30 px-4 py-3 text-xs font-medium text-purple-brand hover:bg-purple-tint/60">
                  <LuUpload className="h-4 w-4" />
                  <span>Choose new JPG / PNG / WebP</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setPreviewSrc(URL.createObjectURL(file));
                      }
                    }}
                  />
                </label>
              </div>

              <div>
                <label
                  htmlFor="media-alt"
                  className="block text-xs font-medium text-foreground"
                >
                  Alt Text (Accessibility &amp; SEO)
                </label>
                <textarea
                  id="media-alt"
                  rows={3}
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-full border border-border-subtle px-4 py-2 text-xs font-medium text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-brand px-5 py-2 text-xs font-semibold text-white hover:bg-purple-hover"
              >
                <LuSave className="h-3.5 w-3.5" />
                <span>Save Asset</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. SITE SETTINGS PANEL (Email, Location, Phone, Hours, Socials)            */
/* -------------------------------------------------------------------------- */

interface SiteSettingsPanelProps {
  settings: CmsSiteSettings;
  onSave: (next: CmsSiteSettings) => void;
}

export function SiteSettingsPanel({
  settings,
  onSave,
}: SiteSettingsPanelProps) {
  const [form, setForm] = useState<CmsSiteSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Company Contact &amp; Site Settings
          </h2>
          <p className="mt-1 text-xs text-muted">
            Manage primary contact email, headquarters location, operating
            hours, and social links.
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-tint px-3 py-1 text-xs font-medium text-purple-brand">
            <LuCircleCheck className="h-3.5 w-3.5" />
            <span>Settings saved</span>
          </span>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-foreground">
            Brand / Group Name
          </label>
          <input
            type="text"
            value={form.brandName}
            onChange={(e) => setForm({ ...form, brandName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm focus:border-purple-brand focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground">
            Primary Contact Email
          </label>
          <div className="relative mt-1.5">
            <LuMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-border-subtle py-2.5 pl-10 pr-3.5 text-sm focus:border-purple-brand focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground">
            Group Enquiries Phone
          </label>
          <div className="relative mt-1.5">
            <LuPhone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-border-subtle py-2.5 pl-10 pr-3.5 text-sm focus:border-purple-brand focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground">
            Headquarters Location
          </label>
          <div className="relative mt-1.5">
            <LuMapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={form.headquarters}
              onChange={(e) =>
                setForm({ ...form, headquarters: e.target.value })
              }
              className="w-full rounded-xl border border-border-subtle py-2.5 pl-10 pr-3.5 text-sm focus:border-purple-brand focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground">
            Operating Hours
          </label>
          <input
            type="text"
            value={form.hours}
            onChange={(e) => setForm({ ...form, hours: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm focus:border-purple-brand focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border-subtle px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-foreground">
              Maintenance Mode
            </p>
            <p className="text-[11px] text-muted">
              Route public traffic to /maintenance
            </p>
          </div>
          <input
            type="checkbox"
            checked={form.maintenanceMode}
            onChange={(e) =>
              setForm({ ...form, maintenanceMode: e.target.checked })
            }
            className="h-4 w-4 accent-purple-brand"
          />
        </div>
      </div>

      <h3 className="mt-8 border-t border-border-subtle pt-6 text-xs font-semibold uppercase tracking-wider text-purple-brand">
        Social Media Links
      </h3>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-foreground">
            LinkedIn URL
          </label>
          <input
            type="url"
            value={form.linkedinUrl}
            onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2 text-xs focus:border-purple-brand focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground">
            X (Twitter) URL
          </label>
          <input
            type="url"
            value={form.xUrl}
            onChange={(e) => setForm({ ...form, xUrl: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2 text-xs focus:border-purple-brand focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground">
            Facebook URL
          </label>
          <input
            type="url"
            value={form.facebookUrl}
            onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2 text-xs focus:border-purple-brand focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground">
            Instagram URL
          </label>
          <input
            type="url"
            value={form.instagramUrl}
            onChange={(e) =>
              setForm({ ...form, instagramUrl: e.target.value })
            }
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2 text-xs focus:border-purple-brand focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-border-subtle pt-5">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-brand px-4 py-1.5 text-xs font-medium text-white hover:bg-purple-hover"
        >
          <LuSave className="h-3.5 w-3.5" />
          <span>Save Site Settings</span>
        </button>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. USER MANAGEMENT PANEL                                                   */
/* -------------------------------------------------------------------------- */

interface UserManagementPanelProps {
  users: CmsUser[];
  onAddUser: (user: CmsUser) => void;
  onToggle2FA: (id: string) => void;
  onRequestDelete: (user: CmsUser) => void;
}

export function UserManagementPanel({
  users,
  onAddUser,
  onToggle2FA,
  onRequestDelete,
}: UserManagementPanelProps) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<CmsUser["role"]>("Content Editor");

  const handleInvite = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onAddUser({
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role,
      twoFactorEnabled: true,
      status: "Invited",
      lastActive: "Pending invite",
    });
    setName("");
    setEmail("");
    setInviteOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            CMS Users &amp; Access Control
          </h2>
          <p className="text-xs text-muted">
            Manage administrator roles, 2FA enforcement, and team invitations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-brand px-3.5 py-1.5 text-xs font-medium text-white hover:bg-purple-hover"
        >
          <LuPlus className="h-3.5 w-3.5" />
          <span>Invite User</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border-subtle bg-[#f8f7fb] text-[11px] font-semibold uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">2FA Security</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-purple-tint/20">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <p className="text-[11px] text-muted">{user.email}</p>
                  </td>
                  <td className="px-5 py-4 font-medium text-purple-brand">
                    {user.role}
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onToggle2FA(user.id)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        user.twoFactorEnabled
                          ? "bg-purple-tint text-purple-brand"
                          : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      <LuShieldCheck className="h-3 w-3" />
                      <span>
                        {user.twoFactorEnabled ? "2FA Enabled" : "2FA Off"}
                      </span>
                    </button>
                  </td>
                  <td className="px-5 py-4 text-muted">
                    {user.status} · {user.lastActive}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onRequestDelete(user)}
                      aria-label={`Remove ${user.name}`}
                      className="cursor-pointer rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
                    >
                      <LuTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite User Slide-Over */}
      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-purple-deep/45 backdrop-blur-xs">
          <form
            onSubmit={handleInvite}
            className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <h3 className="text-lg font-semibold text-foreground">
                  Invite CMS User
                </h3>
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className="cursor-pointer rounded-full p-2 text-muted hover:bg-purple-tint"
                >
                  <LuX className="h-5 w-5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mphatso Phiri"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm focus:border-purple-brand focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@kondaniholdings.com"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm focus:border-purple-brand focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground">
                  Access Role
                </label>
                <select
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value as CmsUser["role"])
                  }
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm focus:border-purple-brand focus:outline-none"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="HR Manager">HR Manager</option>
                  <option value="Content Editor">Content Editor</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="cursor-pointer rounded-full border border-border-subtle px-4 py-2 text-xs font-medium text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-purple-brand px-5 py-2 text-xs font-semibold text-white hover:bg-purple-hover"
              >
                Send Invitation
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
