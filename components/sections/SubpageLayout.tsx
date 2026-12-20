import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { SiteCtaBanner } from "@/components/sections/SiteCtaBanner";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { Reveal, ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/ui/Navbar";
import { NAV_LINKS, SITE_INFO } from "@/lib/kondani-data";

interface SubpageLayoutProps {
  children: ReactNode;
  heroTitle: string;
  heroDescription: string;
  heroImageSrc?: string;
  heroImageAlt?: string;
  heroPaddedBottom?: boolean;
}

export function SubpageLayout({
  children,
  heroTitle,
  heroDescription,
  heroImageSrc,
  heroImageAlt,
  heroPaddedBottom = false,
}: SubpageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-purple-brand px-4 py-2 text-xs font-medium text-white shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar
        brandName={SITE_INFO.brandName}
        logoSrc={SITE_INFO.logoSrc}
        logoAlt={SITE_INFO.logoAlt}
        links={NAV_LINKS}
        primaryActionLabel="Contact Us"
        primaryActionHref="/contact"
        variant="overlay"
      />

      <main id="main-content" className="flex-1 bg-white">
        <SubpageHero
          title={heroTitle}
          description={heroDescription}
          imageSrc={heroImageSrc}
          imageAlt={heroImageAlt}
          paddedBottom={heroPaddedBottom}
        />
        {children}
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
