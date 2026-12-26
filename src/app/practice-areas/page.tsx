import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { assetPath } from "@/lib/paths";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata: Metadata = {
  title: `Practice Areas | Legal Services in ${FIRM_CONFIG.city}`,
  description: `Explore legal practice areas at ${FIRM_CONFIG.legalName}, ${FIRM_CONFIG.city}: civil litigation, criminal law, corporate & commercial law, property disputes, family law, consumer protection, contracts, and banking disputes.`,
  alternates: { canonical: "/practice-areas" },
};

export default function PracticeAreasPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Practice Areas", path: "/practice-areas" },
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
            items={[{ label: "Home", href: "/" }, { label: "Practice Areas" }]}
          />
          <div className="mt-10 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                Practice Areas
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1]">
              Structured legal services across litigation and advisory.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-[1.75] text-[#F8F7F3]/78 max-w-2xl">
              Select any practice area below to review types of matters handled,
              relevant legal services, applicable forums, and consultation
              details.
            </p>
          </div>

          {/* Quick jump links */}
          <nav
            aria-label="Jump to practice area"
            className="mt-10 pt-8 border-t border-[#F8F7F3]/15 flex flex-wrap gap-2.5"
          >
            {PRACTICE_AREAS.map((area) => (
              <a
                key={area.slug}
                href={`#${area.slug}`}
                className="text-xs tracking-[0.06em] border border-[#F8F7F3]/20 px-4 py-2 text-[#F8F7F3]/80 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
              >
                {area.index} · {area.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20 lg:space-y-28">
          {PRACTICE_AREAS.map((area, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={area.slug}>
                <article
                  id={area.slug}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-20 lg:pb-24 border-b border-[#101D35]/12 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative aspect-[16/11] overflow-hidden bg-[#101D35]">
                      <Image
                        src={assetPath(area.image)}
                        alt={area.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 border border-[#101D35]/15 text-[#A6854D]">
                        <PracticeIcon iconKey={area.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A6854D]">
                        Practice {area.index}
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-normal text-[#101D35]">
                      {area.title}
                    </h2>

                    <p className="mt-4 text-base leading-[1.75] text-[#333333]">
                      {area.overview[0]}
                    </p>

                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#101D35]/12">
                      <div>
                        <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101D35]">
                          Matters Handled
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-[#5A5F66]">
                          {area.mattersHandled.slice(0, 4).map((m) => (
                            <li key={m} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 w-1 h-1 bg-[#C5A46D] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101D35]">
                          Relevant Legal Services
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-[#5A5F66]">
                          {area.services.slice(0, 4).map((s) => (
                            <li key={s} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 w-1 h-1 bg-[#C5A46D] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/practice-areas/${area.slug}`}
                        className="inline-flex items-center gap-2 bg-[#101D35] text-[#F8F7F3] hover:bg-[#18294A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                      >
                        <span>Detailed Overview</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#C5A46D]"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={`/contact?area=${encodeURIComponent(area.title)}#enquiry-form`}
                        className="link-editorial text-xs font-semibold uppercase tracking-[0.15em] text-[#101D35] hover:text-[#A6854D]"
                      >
                        <span>Enquire on This Matter</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
