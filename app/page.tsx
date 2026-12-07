import { BlogSection } from "@/components/sections/BlogSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { PresenceSection } from "@/components/sections/PresenceSection";
import { SiteCtaBanner } from "@/components/sections/SiteCtaBanner";
import { ImageCard } from "@/components/ui/ImageCard";
import { PillButton } from "@/components/ui/PillButton";
import { StatCard } from "@/components/ui/StatCard";
import { TabSection } from "@/components/ui/TabSection";
import {
  BLOG_POSTS,
  COMPANY_TABS,
  HERO_SLIDES,
  HERO_STATS,
  NAV_LINKS,
  PRESENCE_LOCATIONS,
  SITE_INFO,
  SUBSIDIARIES,
} from "@/lib/kondani-data";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground">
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
          <TabSection
            tabs={COMPANY_TABS}
            ariaLabel="About Kondani Holdings Group"
          />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <ImageCard
              src="/images/card-leadership.jpg"
              alt="Kondani Holdings Group leadership reviewing strategic plans"
            />

            <StatCard
              value="6"
              title="Subsidiary Companies"
              description="Operating across technology, agriculture, real estate, construction, transportation, and general trade with majority group stewardship."
              variant="neutral"
              href="/services"
            />

            <ImageCard
              src="/images/card-operations.jpg"
              alt="Modern sustainable infrastructure and agricultural operations"
            />

            <StatCard
              value="100%"
              title="Malawian Owned"
              description="Rooted in Malawi with active operations across five regional hubs and a long-term ambition for Southern African expansion."
              variant="purple"
              href="/about"
            />
          </div>
        </section>

        {/* Six Pillars Services / Portfolio Summary */}
        <PortfolioSection
          id="services"
          eyebrow="Our Services"
          title="The six pillars of our group"
          ctaLabel="Explore Services"
          ctaHref="/services"
          items={SUBSIDIARIES}
        />

        {/* Our Presence Summary */}
        <PresenceSection
          id="presence"
          eyebrow="Our Presence"
          title="Rooted in Malawi, growing regionally"
          description="Kondani Holdings Group operates across Malawi's major cities and economic corridors, with strategic ambitions for regional expansion across Southern Africa."
          locations={PRESENCE_LOCATIONS}
        />

        {/* Blog & Insights Summary */}
        <BlogSection
          id="blog"
          eyebrow="Insights & News"
          title="Latest from Kondani Holdings Group"
          posts={BLOG_POSTS.slice(0, 3)}
          showViewAll
        />

        {/* Shared Site-Wide CTA Banner */}
        <SiteCtaBanner />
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
    </div>
  );
}
