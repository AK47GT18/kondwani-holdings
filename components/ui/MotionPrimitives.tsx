"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealVariant =
  | "up"
  | "down"
  | "left"
  | "right"
  | "pop"
  | "fade"
  | "blur";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

const VARIANT_HIDDEN: Record<
  RevealVariant,
  { opacity: number; x?: number; y?: number; scale?: number; filter?: string }
> = {
  up: { opacity: 0, y: 14 },
  down: { opacity: 0, y: -14 },
  left: { opacity: 0, x: -16 },
  right: { opacity: 0, x: 16 },
  pop: { opacity: 0, y: 8, scale: 0.97 },
  fade: { opacity: 0 },
  blur: { opacity: 0, y: 8, filter: "blur(4px)" },
};

const VARIANT_VISIBLE = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
};

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 0.28,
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
      viewport={{ once: false, amount: 0.04, margin: "160px 0px 160px 0px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CurtainReveal({
  children,
  direction = "left",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    direction === "left"
      ? { opacity: 0, x: -16, scale: 0.98 }
      : direction === "right"
        ? { opacity: 0, x: 16, scale: 0.98 }
        : { opacity: 0, y: 14, scale: 0.98 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.04, margin: "160px 0px 160px 0px" }}
      transition={{ duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  stagger = 0.05,
  className = "",
}: {
  children: ReactNode;
  stagger?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.04, margin: "160px 0px 160px 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HoverLift({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  value,
  duration = 0.85,
}: {
  value: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: false,
    margin: "120px 0px 120px 0px",
  });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const targetNum = match ? Number.parseInt(match[2], 10) : null;
  const suffix = match?.[3] ?? "";

  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (prefersReduced || targetNum === null) {
      setDisplay(value);
      return;
    }

    if (!isInView) {
      setDisplay(`${prefix}0${suffix}`);
      return;
    }

    const controls = animate(0, targetNum, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${prefix}${Math.round(latest)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, targetNum, prefix, suffix, duration, prefersReduced, value]);

  return <span ref={ref}>{display}</span>;
}
