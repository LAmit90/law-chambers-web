import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { assetPath } from "@/lib/paths";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata: Metadata = {
  title: `About the Chambers & Advocate Profile | ${FIRM_CONFIG.city}`,
  description: `Learn about ${FIRM_CONFIG.legalName} in Shivajinagar, ${FIRM_CONFIG.city} — legal philosophy, professional background, educational qualifications, Bar Council enrollment, and core practice areas.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { leadAdvocate } = FIRM_CONFIG;
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* Editorial Page Header */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-24 bg-[#101D35] text-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <div className="mt-10 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                About the Chambers
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1] tracking-[-0.02em]">
              Principled representation rooted in preparation and integrity.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-[1.75] text-[#F8F7F3]/78 max-w-2xl">
              {FIRM_CONFIG.legalName} is a legal practice based at Nakoda Court,
              Shivajinagar, {FIRM_CONFIG.city}. Fields appearing in brackets are
              editable placeholders awaiting verified advocate details.
            </p>
          </div>
        </div>
      </section>

      {/* Main Profile Section */}
      <section className="py-20 lg:py-28 bg-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Portrait */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative">
                <div
                  className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-[#C5A46D]/60 pointer-events-none"
                  aria-hidden="true"
                />
                <figure className="relative aspect-[3/4] overflow-hidden bg-[#101D35]">
                  <Image
                    src={assetPath(leadAdvocate.portraitSrc)}
                    alt="Advocate portrait placeholder — replace with verified photograph"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </figure>
              </div>
              <div className="mt-7 pt-5 border-t border-[#101D35]/15">
                <p className="font-serif text-2xl text-[#101D35]">
                  {leadAdvocate.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A6854D]">
                  {leadAdvocate.designation}
                </p>
                <p className="mt-2 text-[11px] text-[#5A5F66]">
                  [Placeholder portrait — replace with verified photograph in{" "}
                  <code className="text-[#101D35]">public/images/advocate-portrait.webp</code>]
                </p>
              </div>
            </div>

            {/* Editorial Biography */}
            <div className="lg:col-span-6 lg:col-start-7">
              <SectionHeading
                eyebrow="Biography"
                title="Dedicated to careful analysis and measured advocacy."
              />

              <div className="mt-8 space-y-6 text-base leading-[1.85] text-[#333333]">
                {leadAdvocate.fullBio.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Educational Qualifications */}
              <Reveal className="mt-14 pt-10 border-t border-[#101D35]/15">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6854D]">
                  Educational Qualifications
                </h2>
                <ul className="mt-6 space-y-5">
                  {leadAdvocate.qualifications.map((item) => (
                    <li
                      key={item.degree}
                      className="pb-5 border-b border-[#101D35]/10 last:border-b-0 last:pb-0"
                    >
                      <p className="font-serif text-2xl text-[#101D35]">
                        {item.degree}
                      </p>
                      <p className="mt-1 text-sm text-[#5A5F66]">
                        {item.institution} · {item.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Bar Council Enrollment */}
              <Reveal className="mt-12 pt-10 border-t border-[#101D35]/15">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6854D]">
                  Bar Council Enrollment Details
                </h2>
                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#F0EEE7] border border-[#101D35]/10 p-6">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A5F66]">
                      State Bar Council
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#101D35]">
                      {leadAdvocate.barEnrollment.council}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A5F66]">
                      Enrollment No.
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#101D35]">
                      {leadAdvocate.barEnrollment.enrollmentNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A5F66]">
                      Year of Enrollment
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#101D35]">
                      {leadAdvocate.barEnrollment.yearOfEnrollment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A5F66]">
                      Practice Certificate
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#101D35]">
                      {leadAdvocate.barEnrollment.sanadStatus}
                    </dd>
                  </div>
                </dl>
              </Reveal>

              {/* Experience & Forums */}
              <Reveal className="mt-12 pt-10 border-t border-[#101D35]/15">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6854D]">
                  Professional Experience &amp; Forums
                </h2>
                <p className="mt-4 font-serif text-xl text-[#101D35]">
                  {leadAdvocate.experienceYears}
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5A5F66]">
                  {leadAdvocate.courtsAndForums.map((forum) => (
                    <li key={forum} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#C5A46D] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{forum}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Philosophy */}
      <section className="py-20 lg:py-28 bg-[#101D35] text-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Legal Philosophy & Approach"
            title="Four principles that guide every instruction."
            tone="light"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadAdvocate.philosophy.map((item, idx) => (
              <Reveal
                key={item.number}
                delayMs={idx * 70}
                className="pt-6 border-t border-[#C5A46D]/40"
              >
                <span className="text-xs font-medium tracking-[0.2em] text-[#C5A46D]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-[#F8F7F3]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#F8F7F3]/75">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Specialization */}
      <section className="py-20 lg:py-28 bg-[#F8F7F3] border-b border-[#101D35]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Areas of Specialization"
              title="Core practice domains."
            />
            <Link
              href="/practice-areas"
              className="link-editorial text-xs font-semibold uppercase tracking-[0.18em] text-[#101D35] hover:text-[#A6854D]"
            >
              <span>All Practice Details</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRACTICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/practice-areas/${area.slug}`}
                className="group border border-[#101D35]/15 bg-white p-6 hover:border-[#C5A46D] transition-colors flex items-center justify-between gap-3"
              >
                <span className="font-serif text-lg text-[#101D35] group-hover:text-[#A6854D] transition-colors">
                  {area.title}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#C5A46D] shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
