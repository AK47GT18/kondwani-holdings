import { CareersPreview } from "@/components/sections/CareersPreview";
import { Footer } from "@/components/sections/Footer";
import { GroupAdvantageSection } from "@/components/sections/GroupAdvantageSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { SiteCtaBanner } from "@/components/sections/SiteCtaBanner";
import { ImageCard } from "@/components/ui/ImageCard";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { Reveal, ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { StatCard } from "@/components/ui/StatCard";
import { TabSection } from "@/components/ui/TabSection";
import {
  CAREER_OPENINGS,
  COMPANY_TABS,
  HERO_SLIDES,
  HERO_STATS,
  NAV_LINKS,
  SITE_INFO,
  SUBSIDIARIES,
} from "@/lib/kondani-data";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-purple-brand px-4 py-2 text-xs font-medium text-white shadow-lg"
      >
        Skip to main content
      </a>

      <main id="main-content" className="flex-1 bg-white">
        <HeroSection
          brandName={SITE_INFO.brandName}
          navLinks={NAV_LINKS}
          imageSrc="/images/hero-enterprise.jpg"
          imageAlt="Kondani Holdings Group architectural headquarters overlooking green hills at twilight"
          slides={HERO_SLIDES}
          stats={HERO_STATS}
        />

        {/* Group Summary & Bento Showcase */}
        <section
          id="about"
          className="mx-auto max-w-7xl bg-white px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
        >
          <Reveal variant="up">
            <TabSection
              tabs={COMPANY_TABS}
              ariaLabel="About Kondani Holdings Group"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal variant="pop" delay={0}>
              <ImageCard
                src="/images/card-leadership.jpg"
                alt="Kondani Holdings Group leadership reviewing strategic plans"
              />
            </Reveal>

            <Reveal variant="pop" delay={0.06}>
              <StatCard
                value="6"
                title="Subsidiary Companies"
                description="Operating across technology, agriculture, real estate, construction, transportation, and general trade with majority group stewardship."
                variant="neutral"
                href="/services"
              />
            </Reveal>

            <Reveal variant="pop" delay={0.12}>
              <ImageCard
                src="/images/card-operations.jpg"
                alt="Modern sustainable infrastructure and agricultural operations"
              />
            </Reveal>

            <Reveal variant="pop" delay={0.18}>
              <StatCard
                value="100%"
                title="Malawian Owned"
                description="Rooted in Malawi with active operations across five regional hubs and a long-term ambition for Southern African expansion."
                variant="purple"
                href="/about"
              />
            </Reveal>
          </div>
        </section>

        {/* Six Pillars Services / Portfolio Summary */}
        <Reveal variant="up">
          <PortfolioSection
            id="services"
            eyebrow="Our Services"
            title="The six pillars of our group"
            ctaLabel="Explore Services"
            ctaHref="/services"
            items={SUBSIDIARIES}
          />
        </Reveal>

        {/* Group Advantage & Stewardship Model */}
        <Reveal variant="left">
          <GroupAdvantageSection id="advantage" />
        </Reveal>

        {/* Careers Summary */}
        <Reveal variant="up">
          <CareersPreview
            id="careers"
            eyebrow="Careers at Kondani"
            title="Open opportunities across our group"
            openings={CAREER_OPENINGS.slice(0, 3)}
          />
        </Reveal>

        {/* Shared Site-Wide CTA Banner */}
        <Reveal variant="pop">
          <SiteCtaBanner />
        </Reveal>
      </main>

      <Footer
        brandName={SITE_INFO.brandName}
        logoSrc={SITE_INFO.logoSrc}
        logoAlt={SITE_INFO.logoAlt}
        address={SITE_INFO.headquarters}
        email={SITE_INFO.email}
        phone={SITE_INFO.phone}
        hours={SITE_INFO.hours}
      />

      <BackToTopButton />
    </div>
  );
}
