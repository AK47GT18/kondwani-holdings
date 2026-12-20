"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { CountUp } from "../ui/MotionPrimitives";
import { Navbar, type NavLink } from "../ui/Navbar";
import type { StatItem } from "./StatsStrip";

export interface HeroSlide {
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

interface HeroSectionProps {
  brandName: string;
  navLinks: NavLink[];
  imageSrc: string;
  imageAlt: string;
  slides: HeroSlide[];
  stats?: StatItem[];
}

export function HeroSection({
  brandName,
  navLinks,
  imageSrc,
  imageAlt,
  slides,
  stats = [],
}: HeroSectionProps) {
  const current = slides[0];
  const prefersReduced = useReducedMotion();

  if (!current) return null;

  return (
    <section className="relative flex min-h-screen min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-purple-deep text-white">
      {/* Background LCP Image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Smooth Bottom-to-Top Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-purple-deep/95 via-purple-deep/45 to-purple-deep/25"
      />

      {/* Overlaid Sticky Navbar */}
      <Navbar
        brandName={brandName}
        links={navLinks}
        primaryActionLabel="Contact Us"
        primaryActionHref="/contact"
        variant="overlay"
      />

      {/* Lower-Third Blended Editorial Content (Static Text, Subtle Entrance) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-36 sm:px-8 sm:pb-12 lg:px-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/85">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-white"
            />
            <span>{current.eyebrow}</span>
          </p>
          <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            {current.headline}
          </h1>
        </motion.div>

        {/* Seamless Blended Stats Row at Bottom of Hero Image */}
        {stats.length > 0 && (
          <motion.dl
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-2 gap-6 pt-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-3 sm:flex-col sm:gap-1"
              >
                <dd className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  <CountUp value={stat.value} />
                </dd>
                <dt className="text-xs font-medium text-white/75">
                  {stat.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        )}
      </div>
    </section>
  );
}
