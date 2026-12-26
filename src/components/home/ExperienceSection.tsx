import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ExperienceSection() {
  const { leadAdvocate } = FIRM_CONFIG;

  return (
    <section
      aria-labelledby="experience-heading"
      className="py-24 lg:py-32 bg-[#F8F7F3] border-b border-[#101D35]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Professional Experience & Credentials"
            title="Qualifications, enrollment & forums."
            description="Items shown in brackets are editable placeholders to be replaced with verified advocate records prior to publication."
          />

          <Link
            href="/expertise"
            className="link-editorial shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#101D35] hover:text-[#A6854D] transition-colors self-start lg:self-end"
          >
            <span>Explore Our Expertise</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 border-t border-[#101D35]/15">
          {/* Column 1: Qualifications */}
          <Reveal className="py-10 lg:pr-10 border-b lg:border-b-0 lg:border-r border-[#101D35]/15">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
              Educational Qualifications
            </h3>
            <ul className="mt-6 space-y-6">
              {leadAdvocate.qualifications.map((q) => (
                <li key={q.degree}>
                  <p className="font-serif text-xl text-[#101D35]">{q.degree}</p>
                  <p className="mt-1 text-sm text-[#5A5F66]">
                    {q.institution} · {q.year}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 2: Bar Enrollment */}
          <Reveal
            delayMs={80}
            className="py-10 lg:px-10 border-b lg:border-b-0 lg:border-r border-[#101D35]/15"
          >
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
              Bar Council Enrollment
            </h3>
            <dl className="mt-6 space-y-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5F66]">
                  State Bar Council
                </dt>
                <dd className="mt-1 font-serif text-xl text-[#101D35]">
                  {leadAdvocate.barEnrollment.council}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5F66]">
                  Enrollment Number
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#101D35]">
                  {leadAdvocate.barEnrollment.enrollmentNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5F66]">
                  Year / Status
                </dt>
                <dd className="mt-1 text-sm text-[#5A5F66]">
                  {leadAdvocate.barEnrollment.yearOfEnrollment} ·{" "}
                  {leadAdvocate.barEnrollment.sanadStatus}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Column 3: Courts & Practice Experience */}
          <Reveal delayMs={160} className="py-10 lg:pl-10">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
              Forums &amp; Relevant Experience
            </h3>
            <p className="mt-6 font-serif text-xl text-[#101D35]">
              {leadAdvocate.experienceYears}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5A5F66]">
              {leadAdvocate.courtsAndForums.map((forum) => (
                <li key={forum} className="flex items-start gap-2.5">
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
    </section>
  );
}
