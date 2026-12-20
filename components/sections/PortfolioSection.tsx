import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuArrowUpRight,
  LuBuilding2,
  LuCar,
  LuCpu,
  LuHardHat,
  LuPackage,
  LuSprout,
} from "react-icons/lu";
import { StaggerGrid, StaggerItem } from "../ui/MotionPrimitives";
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

const SECTOR_ICONS: Record<string, IconType> = {
  Technology: LuCpu,
  "General Trade": LuPackage,
  "Real Estate": LuBuilding2,
  Transportation: LuCar,
  Agriculture: LuSprout,
  Construction: LuHardHat,
};

const SECTOR_IMAGES: Record<string, string> = {
  Technology: "/images/service-technology.jpg",
  "General Trade": "/images/service-trade.jpg",
  "Real Estate": "/images/service-realestate.jpg",
  Transportation: "/images/service-carhire.jpg",
  Agriculture: "/images/service-farms.jpg",
  Construction: "/images/service-construction.jpg",
};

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

        {/* 3-Column Borderless Photographic Summary Grid with Stagger */}
        <StaggerGrid className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = SECTOR_ICONS[item.sector] ?? LuBuilding2;
            const imageSrc =
              SECTOR_IMAGES[item.sector] ?? "/images/card-operations.jpg";
            return (
              <StaggerItem key={item.number}>
                <article className="group flex flex-col">
                <Link
                  href={item.href ?? "/services"}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-sm"
                >
                  <Image
                    src={imageSrc}
                    alt={`${item.name} — ${item.sector}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-purple-brand">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.sector}</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-muted">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-foreground">
                  <Link
                    href={item.href ?? "/services"}
                    className="transition-colors group-hover:text-purple-brand"
                  >
                    {item.name}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <div className="mt-4">
                  <Link
                    href={item.href ?? "/services"}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-brand transition-opacity hover:opacity-80"
                  >
                    <span>Explore</span>
                    <LuArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
