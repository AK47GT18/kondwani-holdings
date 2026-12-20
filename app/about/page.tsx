import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight,
  LuCompass,
  LuGlobe,
  LuMapPin,
  LuShieldCheck,
  LuTarget,
  LuTrendingUp,
} from "react-icons/lu";
import { GroupAdvantageSection } from "@/components/sections/GroupAdvantageSection";
import { MalawiMapSection } from "@/components/sections/MalawiMapSection";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import {
  CountUp,
  CurtainReveal,
  HoverLift,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { PillButton } from "@/components/ui/PillButton";
import {
  CORE_VALUES,
  FEATURED_PROJECTS,
  HERO_STATS,
  PRESENCE_LOCATIONS,
} from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "About Us | Kondani Holdings Group",
  description:
    "Learn about Kondani Holdings Group — our story, vision and mission, featured group projects, core values, and national footprint across Malawi.",
};

const VALUE_ICONS = [LuShieldCheck, LuTrendingUp, LuCompass, LuGlobe];

export default function AboutPage() {
  return (
    <SubpageLayout
      heroTitle="About Us"
      heroDescription="A 100% Malawian-owned multisectoral holding group built on vision, diversity, and long-term operational stewardship."
      heroImageSrc="/images/card-leadership.jpg"
      heroImageAlt="Kondani Holdings Group executive leadership team"
    >
      {/* 1. Who We Are & Company Story */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>Who We Are</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium leading-[1.15] tracking-tight text-foreground sm:text-4xl">
              Built on purposeful diversification across six core industries
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[15px]">
              Kondani Holdings Group is a dynamic multisectoral parent company
              headquartered in Lilongwe, overseeing six majority-owned
              subsidiary businesses across technology, agriculture, real estate,
              construction, transportation, and general trade.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              By providing unified strategic direction, patient capital, and
              shared operational expertise, we empower each subsidiary to lead
              its market while collaborating across the group to deliver
              large-scale projects throughout Malawi and Southern Africa.
            </p>

            {/* Key Figures */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border-subtle pt-8 sm:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-2xl font-semibold tracking-tight text-purple-brand sm:text-3xl">
                    <CountUp value={stat.value} />
                  </dd>
                  <dt className="mt-1 text-xs font-medium text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Editorial Dual-Photo Composition with Curtain Reveal */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <CurtainReveal direction="left">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border-subtle">
                <Image
                  src="/images/card-leadership.jpg"
                  alt="Kondani Holdings Group executive strategy session"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </CurtainReveal>
            <CurtainReveal direction="right" delay={0.1}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border-subtle sm:mt-8">
                <Image
                  src="/images/card-operations.jpg"
                  alt="Kondani Holdings Group infrastructure and commercial operations"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </CurtainReveal>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission — Seamless Dark-Purple Editorial Band */}
      <Reveal variant="blur">
        <section
          id="vision-mission"
          className="bg-purple-deep py-16 text-white sm:py-24"
        >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Vision */}
            <div className="rounded-2xl border border-white/15 bg-white/5 p-8 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#dfd7ec]">
                <LuCompass className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Our Vision</span>
              </div>
              <h2 className="mt-4 text-2xl font-medium leading-[1.25] tracking-tight text-white sm:text-3xl">
                To be Malawi&apos;s most trusted multisectoral holding group,
                scaling locally owned enterprises regionally.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#dfd7ec]">
                We envision resilient supply chains, modern urban corridors, and
                technology-enabled operations led by Malawian talent and built
                to compete across Southern Africa for generations.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-2xl border border-white/15 bg-purple-brand p-8 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#dfd7ec]">
                <LuTarget className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Our Mission</span>
              </div>
              <h2 className="mt-4 text-2xl font-medium leading-[1.25] tracking-tight text-white sm:text-3xl">
                &ldquo;Delivering innovative solutions and exceptional value
                across industries — today, tomorrow, and beyond.&rdquo;
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#dfd7ec]">
                By holding and growing businesses across complementary sectors,
                we create synergies that uplift communities, drive economic
                development, and generate enduring value for every stakeholder.
              </p>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* 3. Featured Group Projects & Initiatives */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>Group Projects &amp; Impact</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Initiatives shaping growth across Malawi
            </h2>
          </div>

          <PillButton variant="outline" href="/services">
            Explore All Services →
          </PillButton>
        </div>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <StaggerItem key={project.title}>
              <HoverLift className="h-full">
                <article className="group h-full overflow-hidden rounded-2xl border border-border-subtle bg-white transition-colors hover:border-purple-brand/45">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-purple-brand">
                    {project.subsidiary}
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <LuMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.location}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>
                </article>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 4. How We Operate — Asymmetric Editorial Layout */}
      <section className="border-t border-border-subtle bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Anchor Column */}
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-purple-brand"
                />
                <span>How We Operate</span>
              </p>
              <h2 className="mt-3 text-3xl font-medium leading-[1.15] tracking-tight text-foreground sm:text-4xl">
                Principles that guide every subsidiary
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                Our operating model unites independent sector leadership with
                group-wide governance, ensuring every subsidiary delivers
                consistent quality and measurable long-term value.
              </p>

              <div className="mt-8 rounded-2xl bg-purple-brand p-6 text-white">
                <p className="text-3xl font-semibold tracking-tight">100%</p>
                <p className="mt-1 text-xs font-medium text-[#dfd7ec]">
                  Malawian-owned governance &amp; majority stewardship across
                  all six operating companies.
                </p>
              </div>
            </div>

            {/* Right 2x2 Architectural Principle Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {CORE_VALUES.map((value, index) => {
                const Icon = VALUE_ICONS[index] ?? LuShieldCheck;
                return (
                  <article
                    key={value.number}
                    className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-7 transition-colors hover:border-purple-brand/50"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-tint text-purple-brand">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-2xl font-semibold tracking-tight text-purple-brand/25">
                        {value.number}
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {value.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {value.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Full Malawi Map */}
      <Reveal variant="up">
        <MalawiMapSection locations={PRESENCE_LOCATIONS} />
      </Reveal>

      {/* 6. Group Advantage */}
      <Reveal variant="left">
        <GroupAdvantageSection id="advantage" />
      </Reveal>
    </SubpageLayout>
  );
}
