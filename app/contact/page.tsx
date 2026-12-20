import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_INFO } from "@/lib/kondani-data";

export const metadata: Metadata = {
  title: "Contact | Kondani Holdings Group",
  description:
    "Get in touch with Kondani Holdings Group in Lilongwe, Malawi for investment opportunities, partnerships, supplier enquiries, and careers.",
};

export default function ContactPage() {
  return (
    <SubpageLayout
      heroTitle="Contact us"
      heroDescription="Kondani Holdings Group is ready to partner with you across six industries in Malawi and the wider region."
      heroImageSrc="/images/card-leadership.jpg"
      heroImageAlt="Kondani Holdings Group headquarters team"
      heroPaddedBottom
    >
      <Reveal variant="pop">
        <ContactSection
          headquarters={SITE_INFO.headquarters}
          email={SITE_INFO.email}
          phone={SITE_INFO.phone}
          hours={SITE_INFO.hours}
          overlap
        />
      </Reveal>

      <Reveal variant="blur">
        <section aria-label="Headquarters location map" className="w-full bg-white">
          <iframe
            title="Kondani Holdings Group Headquarters — Lilongwe, Malawi"
            src="https://maps.google.com/maps?q=-13.9626,33.7741+(Kondani+Holdings+Group+HQ)&z=14&output=embed"
            className="h-[340px] w-full border-t border-border-subtle sm:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </Reveal>
    </SubpageLayout>
  );
}
