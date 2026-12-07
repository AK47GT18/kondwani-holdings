"use client";

import { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { LuCheck, LuLink } from "react-icons/lu";

interface ShareButtonsProps {
  slug: string;
  title: string;
}

export function ShareButtons({ slug, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/blog/${slug}`
      : `https://www.kondanigroup.com/blog/${slug}`;

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const platforms = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      Icon: FaLinkedinIn,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      Icon: FaXTwitter,
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Icon: FaFacebookF,
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      Icon: FaWhatsapp,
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
    <div className="flex flex-wrap items-center gap-2.5">
      {platforms.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white text-purple-brand transition-colors hover:border-purple-brand hover:bg-purple-brand hover:text-white"
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ))}

      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy article link"
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 text-xs font-medium text-foreground transition-colors hover:border-purple-brand hover:text-purple-brand"
      >
        {copied ? (
          <>
            <LuCheck className="h-3.5 w-3.5 text-purple-brand" aria-hidden="true" />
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
  );
}
