import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowRight } from "react-icons/lu";

export type PillButtonVariant = "primary" | "outline" | "glass" | "white";

interface PillButtonProps {
  children: ReactNode;
  variant?: PillButtonVariant;
  withArrow?: boolean;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<PillButtonVariant, string> = {
  primary:
    "bg-purple-brand text-white hover:bg-purple-hover border border-transparent shadow-sm",
  outline:
    "bg-white text-foreground border border-border-subtle hover:border-purple-brand/50 hover:bg-purple-tint/40",
  glass:
    "bg-white/15 text-white border border-white/25 backdrop-blur-md hover:bg-white/25",
  white:
    "bg-white text-purple-brand hover:bg-purple-tint border border-transparent shadow-sm",
};

const ARROW_BADGE_CLASSES: Record<PillButtonVariant, string> = {
  primary: "bg-white text-purple-brand",
  outline: "bg-purple-brand text-white",
  glass: "bg-white text-purple-brand",
  white: "bg-purple-brand text-white",
};

export function PillButton({
  children,
  variant = "primary",
  withArrow = false,
  href,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
}: PillButtonProps) {
  const baseClasses =
    "group inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full text-sm font-medium tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer select-none";
  const paddingClasses = withArrow ? "pl-5 pr-1.5 py-1.5" : "px-5 py-2.5";
  const composed = `${baseClasses} ${paddingClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      {children}
      {withArrow && (
        <span
          aria-hidden="true"
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${ARROW_BADGE_CLASSES[variant]}`}
        >
          <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={composed} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={composed}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
