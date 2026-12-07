import Link from "next/link";
import { PillButton } from "../ui/PillButton";

export interface SubsidiaryItem {
  number: string;
  name: string;
  sector: string;
  description: string;
  href?: string;
}

interface PortfolioSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  items: SubsidiaryItem[];
}

export function PortfolioSection({
  id = "subs",
  eyebrow,
  title,
  ctaLabel,
  ctaHref,
  items,
}: PortfolioSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>

          <PillButton variant="outline" href={ctaHref}>
            {ctaLabel} →
          </PillButton>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.number}
              className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 transition-all duration-200 hover:border-purple-brand/45"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-wider text-purple-brand">
                    {item.number}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {item.sector}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {item.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <Link
                  href={item.href ?? "#contact"}
                  className="inline-flex items-center gap-2 text-xs font-medium text-purple-brand transition-opacity hover:opacity-80"
                >
                  <span>Enquire</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
