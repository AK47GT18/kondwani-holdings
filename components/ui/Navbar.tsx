"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { PillButton } from "./PillButton";

export interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  brandName: string;
  logoSrc?: string;
  logoAlt?: string;
  links: NavLink[];
  primaryActionLabel: string;
  primaryActionHref: string;
  variant?: "overlay" | "solid";
}

export function Navbar({
  brandName,
  logoSrc = "/images/kondani-logo.jpg",
  logoAlt = "Kondani Holdings Group logo",
  links,
  primaryActionLabel,
  primaryActionHref,
  variant = "solid",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = variant === "solid" || scrolled;

  const headerPositionClass =
    variant === "overlay" ? "fixed inset-x-0 top-0 z-50" : "sticky top-0 z-50";

  const headerSurfaceClass = isSolid
    ? "bg-white/95 text-foreground border-b border-border-subtle backdrop-blur-md shadow-xs"
    : "bg-transparent text-white border-b border-transparent";

  return (
    <header
      className={`${headerPositionClass} w-full transition-colors duration-200 ${headerSurfaceClass}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 shadow-xs ring-1 ring-border-subtle/60">
            <Image
              src={logoSrc}
              alt={logoAlt}
              fill
              sizes="40px"
              className="rounded-full object-contain"
            />
          </span>
          <span
            className={`text-sm font-semibold tracking-tight sm:text-base ${
              isSolid ? "text-foreground" : "text-white"
            }`}
          >
            {brandName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex lg:gap-11">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  isSolid
                    ? isActive
                      ? "font-semibold text-purple-brand after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-purple-brand"
                      : "text-muted hover:text-purple-brand"
                    : isActive
                      ? "font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-white"
                      : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center md:flex">
          <PillButton
            variant={isSolid ? "primary" : "white"}
            href={primaryActionHref}
            className="!min-h-0 px-3.5 py-1.5 text-sm"
          >
            {primaryActionLabel}
          </PillButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-colors md:hidden ${
            isSolid
              ? "border-border-subtle bg-white text-foreground"
              : "border-white/25 bg-white/10 text-white backdrop-blur-md"
          }`}
        >
          {mobileOpen ? (
            <LuX className="h-5 w-5" aria-hidden="true" />
          ) : (
            <LuMenu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-5 mb-4 rounded-2xl border border-border-subtle bg-white p-5 text-foreground shadow-lg md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-purple-tint text-purple-brand"
                    : "text-foreground hover:bg-purple-tint/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-border-subtle pt-4">
            <PillButton
              variant="primary"
              href={primaryActionHref}
              className="w-full"
            >
              {primaryActionLabel}
            </PillButton>
          </div>
        </div>
      )}
    </header>
  );
}
