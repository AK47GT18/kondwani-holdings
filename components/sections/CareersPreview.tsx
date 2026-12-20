import Link from "next/link";
import { LuArrowRight, LuClock, LuMapPin } from "react-icons/lu";
import type { CareerOpening } from "@/lib/kondani-data";
import { StaggerGrid, StaggerItem } from "../ui/MotionPrimitives";
import { PillButton } from "../ui/PillButton";

interface CareersPreviewProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  openings: CareerOpening[];
}

export function CareersPreview({
  id = "careers",
  eyebrow = "Careers at Kondani",
  title = "Build your career across six industries",
  openings,
}: CareersPreviewProps) {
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

          <PillButton variant="outline" href="/careers">
            View All Openings →
          </PillButton>
        </div>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {openings.map((role) => (
            <StaggerItem key={role.id}>
              <article className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div>
                <p className="text-xs font-semibold text-purple-brand">
                  {role.subsidiary}
                </p>
                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-foreground">
                  <Link
                    href={`/careers/${role.id}`}
                    className="hover:text-purple-brand"
                  >
                    {role.title}
                  </Link>
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <LuMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LuClock className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.type}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {role.summary}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={`/careers/${role.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-brand hover:underline"
                >
                  <span>View Role &amp; Apply</span>
                  <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
