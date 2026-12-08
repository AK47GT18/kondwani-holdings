"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { LuTrafficCone } from "react-icons/lu";
import { CurrentYear } from "../ui/CurrentYear";

interface StatusPageViewProps {
  code?: string;
  title: string;
  description: string;
  variant?: "code" | "maintenance";
  onRetry?: () => void;
  retryLabel?: string;
}

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: FaLinkedinIn },
  { label: "X (Twitter)", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://www.facebook.com", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com", Icon: FaInstagram },
];

export function StatusPageView({
  code = "404",
  title,
  description,
  variant = "code",
  onRetry,
  retryLabel = "Try again",
}: StatusPageViewProps) {
  const digits = code.split("");

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between bg-white px-5 py-10 text-center text-foreground">
      {/* Subtle Top Logo */}
      <Link
        href="/"
        className="inline-flex items-center gap-2.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-80"
      >
        <span className="relative h-8 w-8 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-border-subtle">
          <Image
            src="/images/kondani-logo.jpg"
            alt="Kondani Holdings Group"
            fill
            sizes="32px"
            className="rounded-full object-contain"
          />
        </span>
        <span>Kondani Holdings Group</span>
      </Link>

      {/* Center Minimalist Status Block */}
      <div className="my-auto max-w-lg py-12">
        {variant === "maintenance" ? (
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-purple-tint text-purple-brand">
            <LuTrafficCone className="h-12 w-12" aria-hidden="true" />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="mb-3 flex select-none items-center justify-center text-[6.5rem] font-bold leading-none tracking-tight text-purple-brand sm:text-[8.5rem]"
          >
            {digits.map((char, idx) =>
              char === "0" && idx === 1 ? (
                <span
                  key={idx}
                  className="relative mx-0.5 inline-flex items-center justify-center"
                >
                  <span>0</span>
                  {/* Subtle playful ghost/emblem inside the 0 */}
                  <svg
                    viewBox="0 0 36 40"
                    className="absolute -top-1.5 h-9 w-8 text-white drop-shadow-xs sm:h-11 sm:w-10"
                    fill="currentColor"
                  >
                    <path d="M18 3C10.3 3 5 8.8 5 16.5V34l4.5-3.5L14 34l4-3.5L22 34l4.5-3.5L31 34V16.5C31 8.8 25.7 3 18 3Z" />
                    <circle cx="13.5" cy="15.5" r="2" fill="#361958" />
                    <circle cx="22.5" cy="15.5" r="2" fill="#361958" />
                    <ellipse cx="18" cy="21" rx="2.2" ry="2.8" fill="#361958" />
                  </svg>
                </span>
              ) : (
                <span key={idx}>{char}</span>
              )
            )}
          </div>
        )}

        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
          {description}{" "}
          {variant === "code" && (
            <>
              Go back, or head over to{" "}
              <Link
                href="/"
                className="font-semibold text-purple-brand underline-offset-4 hover:underline"
              >
                Home
              </Link>
              .
            </>
          )}
        </p>

        {onRetry && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onRetry}
              className="cursor-pointer rounded-full bg-purple-brand px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-purple-hover"
            >
              {retryLabel}
            </button>
            <Link
              href="/"
              className="rounded-full border border-border-subtle bg-white px-5 py-2 text-xs font-medium text-foreground transition-colors hover:border-purple-brand/45"
            >
              Home
            </Link>
          </div>
        )}

        {/* Socials + Email Pill (matching reference maintenance card) */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-2.5">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Kondani Holdings Group on ${label}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-purple-brand transition-colors hover:border-purple-brand hover:bg-purple-brand hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
            <span>Send us an Email</span>
            <a
              href="mailto:info@kondaniholdings.com"
              className="rounded-md border border-border-subtle px-3 py-1 font-medium text-foreground transition-colors hover:border-purple-brand hover:text-purple-brand"
            >
              info@kondaniholdings.com
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Credit */}
      <p className="text-[11px] text-muted">
        © <CurrentYear /> Kondani Holdings Group · Developed by{" "}
        <a
          href="https://goldenhour265.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-purple-brand hover:underline"
        >
          Goldenhour
        </a>
      </p>
    </main>
  );
}
