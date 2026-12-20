"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

interface SubpageHeroProps {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  paddedBottom?: boolean;
}

export function SubpageHero({
  title,
  description,
  imageSrc = "/images/card-leadership.jpg",
  imageAlt = "Kondani Holdings Group",
  paddedBottom = false,
}: SubpageHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden bg-purple-deep pt-32 text-center text-white sm:pt-36 ${
        paddedBottom
          ? "min-h-[420px] pb-32 sm:min-h-[460px]"
          : "min-h-[380px] pb-20 sm:min-h-[430px] sm:pb-24"
      }`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-purple-deep/85 via-purple-brand/75 to-purple-deep/90"
      />
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl px-5"
      >
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#dfd7ec] sm:text-base">
          {description}
        </p>
      </motion.div>
    </section>
  );
}
