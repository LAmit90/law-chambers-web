import type { Metadata } from "next";
import { FIRM_CONFIG } from "@/config/firm";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { PracticeAreasGrid } from "@/components/home/PracticeAreasGrid";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata: Metadata = {
  title: `${FIRM_CONFIG.legalName} | Advocate & Legal Advisory in ${FIRM_CONFIG.city}`,
  description: `Bhosale Law Chambers Associates LLP in Shivajinagar, ${FIRM_CONFIG.city} — civil litigation, criminal law, corporate & commercial disputes, property matters, family law, consumer protection, contracts, and banking disputes.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <PracticeAreasGrid />
      <WhyChooseUsSection />
      <ExperienceSection />
      <ContactCtaSection />
    </>
  );
}
