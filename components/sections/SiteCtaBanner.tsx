import { PillButton } from "../ui/PillButton";

interface SiteCtaBannerProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function SiteCtaBanner({
  eyebrow = "Partner With Kondani",
  headline = "Ready to build enduring value across Malawi?",
  description = "Connect with our Lilongwe headquarters to discuss investment opportunities, multi-sector contracts, or partnerships with any of our six subsidiaries.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
}: SiteCtaBannerProps) {
  return (
    <section
      aria-label="Call to action"
      className="w-full bg-purple-brand py-16 text-white sm:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-[#dfd7ec]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-white"
            />
            <span>{eyebrow}</span>
          </p>
          <h2 className="mt-3 text-2xl font-medium leading-[1.2] tracking-tight sm:text-3xl lg:text-4xl">
            {headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#dfd7ec] sm:text-[15px]">
            {description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <PillButton variant="white" withArrow href={primaryHref}>
            {primaryLabel}
          </PillButton>
          <PillButton variant="glass" href={secondaryHref}>
            {secondaryLabel}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
