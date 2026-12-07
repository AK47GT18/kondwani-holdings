"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "pop";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const VARIANT_HIDDEN: Record<
  RevealVariant,
  { opacity: number; x?: number; y?: number; scale?: number }
> = {
  up: { opacity: 0, y: 18 },
  left: { opacity: 0, x: -20 },
  right: { opacity: 0, x: 20 },
  pop: { opacity: 0, y: 10, scale: 0.96 },
};

const VARIANT_VISIBLE = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
};

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={VARIANT_HIDDEN[variant]}
      whileInView={VARIANT_VISIBLE}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
