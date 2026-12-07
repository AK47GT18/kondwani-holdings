"use client";

import { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { LuCheck, LuLink, LuMail, LuShare2 } from "react-icons/lu";

interface JobShareButtonsProps {
  roleId: string;
  roleTitle: string;
  subsidiary: string;
}

export function JobShareButtons({
  roleId,
  roleTitle,
  subsidiary,
}: JobShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/careers/${roleId}`
      : `https://www.kondanigroup.com/careers/${roleId}`;

  const shareText = `${roleTitle} at ${subsidiary} (Kondani Holdings Group)`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);

  const platforms = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      Icon: FaWhatsapp,
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Icon: FaFacebookF,
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      Icon: FaLinkedinIn,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      Icon: FaXTwitter,
    },
    {
      name: "Email",
      href: `mailto:?subject=${encodedText}&body=${encodedUrl}`,
      Icon: LuMail,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
        <LuShare2 className="h-3.5 w-3.5 text-purple-brand" aria-hidden="true" />
        <span>Share role:</span>
      </span>

      <div className="flex flex-wrap items-center gap-2">
        {platforms.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            target={name === "Email" ? undefined : "_blank"}
            rel={name === "Email" ? undefined : "noopener noreferrer"}
            aria-label={`Share job on ${name}`}
            title={`Share on ${name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white text-purple-brand transition-colors hover:border-purple-brand hover:bg-purple-brand hover:text-white"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy job link"
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 text-xs font-medium text-foreground transition-colors hover:border-purple-brand hover:text-purple-brand"
        >
          {copied ? (
            <>
              <LuCheck
                className="h-3.5 w-3.5 text-purple-brand"
                aria-hidden="true"
              />
              <span>Copied</span>
            </>
          ) : (
            <>
              <LuLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
