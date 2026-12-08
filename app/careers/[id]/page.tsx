import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LuArrowLeft, LuClock, LuMapPin } from "react-icons/lu";
import { CareerApplicationModal } from "@/components/sections/CareerApplicationModal";
import { JobDetailTabs } from "@/components/sections/JobDetailTabs";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { JobShareButtons } from "@/components/ui/JobShareButtons";
import { CAREER_OPENINGS } from "@/lib/kondani-data";

export function generateStaticParams() {
  return CAREER_OPENINGS.map((role) => ({ id: role.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const role = CAREER_OPENINGS.find((r) => r.id === id);
  if (!role) {
    return { title: "Role Not Found | Kondani Holdings Group" };
  }
  return {
    title: `${role.title} | Careers | Kondani Holdings Group`,
    description: role.summary,
  };
}

async function CareerDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const role = CAREER_OPENINGS.find((r) => r.id === id);
  if (!role) notFound();

  return (
    <SubpageLayout
      heroTitle={role.title}
      heroDescription={`${role.subsidiary} · ${role.location} · ${role.type}`}
      heroImageSrc="/images/card-leadership.jpg"
      heroImageAlt={`${role.title} at ${role.subsidiary}`}
    >
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-xs font-medium text-purple-brand hover:underline"
          >
            <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to all openings</span>
          </Link>

          <CareerApplicationModal
            roleTitle={role.title}
            subsidiary={role.subsidiary}
            location={role.location}
          />
        </div>

        <div className="mt-10 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
              <span className="font-semibold text-purple-brand">
                {role.subsidiary}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {role.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuClock className="h-3.5 w-3.5" aria-hidden="true" />
                {role.type}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              About the Role
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {role.summary}
            </p>
          </div>

          <JobDetailTabs
            responsibilities={role.responsibilities}
            requirements={role.requirements}
            benefits={role.benefits}
          />

          <div className="flex flex-col items-start justify-between gap-6 border-t border-border-subtle pt-8 sm:flex-row sm:items-center">
            <JobShareButtons
              roleId={role.id}
              roleTitle={role.title}
              subsidiary={role.subsidiary}
            />

            <CareerApplicationModal
              roleTitle={role.title}
              subsidiary={role.subsidiary}
              location={role.location}
            />
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}

function CareerDetailFallback() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <div className="h-[380px] w-full bg-purple-deep sm:h-[430px]" />
      <div className="mx-auto w-full max-w-7xl flex-1 px-5 py-16 sm:px-8 lg:px-10">
        <div className="h-6 w-36 rounded bg-purple-tint" />
        <div className="mt-6 h-8 w-2/3 rounded bg-purple-tint" />
        <div className="mt-4 h-4 w-full rounded bg-purple-tint/60" />
        <div className="mt-2 h-4 w-5/6 rounded bg-purple-tint/60" />
      </div>
    </div>
  );
}

export default function CareerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<CareerDetailFallback />}>
      <CareerDetailContent params={params} />
    </Suspense>
  );
}
