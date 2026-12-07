import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

interface FooterProps {
  brandName: string;
  logoSrc?: string;
  logoAlt?: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  copyrightYear?: number;
}

const SUBSIDIARY_NAMES = [
  "Techgenius Systems Ltd",
  "Kondani Tradings & General Dealers",
  "Kondani Real Estate",
  "Kondani Car Hire",
  "Kondani Farms",
  "Kondani Construction & Tiyeni Ltd",
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: FaLinkedinIn },
  { label: "X (Twitter)", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://www.facebook.com", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com", Icon: FaInstagram },
];

export function Footer({
  brandName,
  logoSrc = "/images/kondani-logo.jpg",
  logoAlt = "Kondani Holdings Group logo",
  email,
  phone,
  address,
  hours,
  copyrightYear = 2025,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-purple-deep text-white">
      {/* Subtle top shimmer line */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pb-10 sm:pt-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & Real Social Icons */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 text-white transition-opacity hover:opacity-90"
            >
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  fill
                  sizes="40px"
                  className="rounded-full object-contain"
                />
              </span>
              <span className="text-base font-semibold tracking-tight">
                {brandName}
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[#dfd7ec]">
              A 100% Malawian-owned multisectoral holding company driving
              innovation, growth, and long-term value across six industries.
            </p>

            <div className="mt-7 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Kondani Holdings Group on ${label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:border-white hover:bg-white hover:text-purple-deep"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Company
            </h2>
            <ul className="mt-5 space-y-3 text-[13px] text-[#dfd7ec]">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Careers", href: "/careers" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subsidiaries */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Our Pillars
            </h2>
            <ul className="mt-5 space-y-3 text-[13px] text-[#dfd7ec]">
              {SUBSIDIARY_NAMES.map((name) => (
                <li key={name}>
                  <Link
                    href="/services"
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Headquarters & Contact */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Headquarters
            </h2>
            <ul className="mt-5 space-y-3.5 text-[13px] text-[#dfd7ec]">
              <li className="flex items-start gap-2.5">
                <LuMapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/75"
                  aria-hidden="true"
                />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <LuMail
                  className="h-4 w-4 shrink-0 text-white/75"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${email}`}
                  className="transition-colors hover:text-white"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <LuPhone
                  className="h-4 w-4 shrink-0 text-white/75"
                  aria-hidden="true"
                />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <LuClock
                  className="h-4 w-4 shrink-0 text-white/75"
                  aria-hidden="true"
                />
                <span className="inline-flex items-center gap-2">
                  <span>{hours}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse"
                  />
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar — Compact Bottom Padding */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#dfd7ec] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              © {copyrightYear} {brandName}. All rights reserved. | Lilongwe,
              Malawi
            </p>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <p>
              Developed by{" "}
              <a
                href="https://goldenhour265.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline-offset-4 hover:underline"
              >
                Goldenhour
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/about" className="transition-colors hover:text-white">
              Governance
            </Link>
            <Link href="/careers" className="transition-colors hover:text-white">
              Careers
            </Link>
            <Link
              href="/cms/login"
              className="rounded-full border border-white/25 px-3 py-1 font-medium text-white transition-colors hover:bg-white hover:text-purple-deep"
            >
              CMS Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
