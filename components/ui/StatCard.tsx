import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { CountUp } from "./MotionPrimitives";

export type StatCardVariant = "neutral" | "purple";

interface StatCardProps {
  value: string;
  title: string;
  description: string;
  href?: string;
  variant?: StatCardVariant;
  className?: string;
}

export function StatCard({
  value,
  title,
  description,
  href = "/services",
  variant = "neutral",
  className = "",
}: StatCardProps) {
  const isPurple = variant === "purple";

  return (
    <article
      className={`group relative flex min-h-[260px] flex-col justify-between rounded-3xl p-7 transition-all duration-200 ${
        isPurple
          ? "bg-purple-brand text-white shadow-sm hover:bg-purple-hover"
          : "bg-white text-foreground shadow-sm hover:shadow-md"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={`text-4xl font-semibold tracking-tight sm:text-[2.75rem] ${
              isPurple ? "text-white" : "text-purple-brand"
            }`}
          >
            <CountUp value={value} />
          </p>
          <h3
            className={`mt-2 text-sm font-semibold tracking-tight ${
              isPurple ? "text-white" : "text-foreground"
            }`}
          >
            {title}
          </h3>
        </div>

        <Link
          href={href}
          aria-label={`Explore ${title}`}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
            isPurple
              ? "bg-white text-purple-brand"
              : "bg-purple-tint text-purple-brand group-hover:bg-purple-brand group-hover:text-white"
          }`}
        >
          <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <p
        className={`mt-6 text-xs leading-relaxed sm:text-[13px] ${
          isPurple ? "text-[#dfd7ec]" : "text-muted"
        }`}
      >
        {description}
      </p>
    </article>
  );
}
