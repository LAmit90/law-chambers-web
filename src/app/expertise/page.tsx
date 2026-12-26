import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { EXPERTISE_PILLARS, WHY_CHOOSE_US } from "@/data/practiceAreas";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata: Metadata = {
  title: `Our Expertise & Legal Methodology | ${FIRM_CONFIG.city}`,
  description: `How ${FIRM_CONFIG.legalName} approaches legal research, strategy, drafting, dispute resolution, and client communication across civil, criminal, commercial, and banking matters.`,
  alternates: { canonical: "/expertise" },
};

export default function ExpertisePage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Expertise", path: "/expertise" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <section className="pt-32 lg:pt-40 pb-16 lg:pb-24 bg-[#101D35] text-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Our Expertise" }]}
          />
          <div className="mt-10 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                Our Expertise
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1]">
              Methodical process from initial review to resolution.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-[1.75] text-[#F8F7F3]/78 max-w-2xl">
              Effective legal counsel relies on clarity of facts, rigorous
              research, disciplined drafting, and transparent communication —
              never hurried assumptions or overstated promises.
            </p>
          </div>
        </div>
      </section>

      {/* Four-Phase Methodology */}
      <section className="py-20 lg:py-28 bg-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Working Process"
            title="How each matter is structured."
            description="While every dispute and transaction carries unique facts and timelines, our chambers follows a consistent four-phase discipline."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#101D35]/12 border border-[#101D35]/12">
            {EXPERTISE_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.phase}
                delayMs={(idx % 2) * 80}
                className="bg-white p-8 lg:p-10"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6854D]">
                  {pillar.phase}
                </p>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-normal text-[#101D35]">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#5A5F66]">
                  {pillar.description}
                </p>
                <ul className="mt-6 pt-5 border-t border-[#101D35]/10 space-y-2.5 text-sm text-[#333333]">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#C5A46D] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards Band */}
      <section className="py-20 lg:py-28 bg-[#252A32] text-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Core Standards"
              title="Commitments that define our practice."
              tone="light"
            />
            <Link
              href="/about"
              className="link-editorial text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D] hover:text-[#D9C093] self-start lg:self-end"
            >
              <span>About the Chambers</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.number} className="pt-6 border-t border-[#F8F7F3]/15">
                <span className="text-xs font-medium tracking-[0.2em] text-[#C5A46D]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal text-[#F8F7F3]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#F8F7F3]/72">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Non-guarantee ethical disclaimer */}
      <section className="py-14 bg-[#F8F7F3] border-b border-[#101D35]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-sm leading-[1.8] text-[#5A5F66]">
            <strong className="font-semibold text-[#101D35]">
              Ethical Practice Note:
            </strong>{" "}
            Legal proceedings depend on facts, admissible evidence, statutory
            interpretation, and judicial discretion. Our chambers does not
            guarantee specific case outcomes or publish promotional claims or
            client testimonials, in adherence to Bar Council of India rules.
          </p>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
