import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { assetPath } from "@/lib/paths";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function IntroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="py-24 lg:py-32 bg-[#F8F7F3] border-b border-[#101D35]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait column */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div
                className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-[#C5A46D]/60 pointer-events-none"
                aria-hidden="true"
              />
              <figure className="relative aspect-[3/4] overflow-hidden bg-[#101D35]">
                <Image
                  src={assetPath(FIRM_CONFIG.leadAdvocate.portraitSrc)}
                  alt="Advocate portrait placeholder — replace with verified photograph"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </figure>
              <p className="mt-4 text-[11px] tracking-[0.06em] text-[#5A5F66]">
                {FIRM_CONFIG.leadAdvocate.name} ·{" "}
                <span className="text-[#A6854D]">
                  [Placeholder portrait — replace before launch]
                </span>
              </p>
            </div>
          </Reveal>

          {/* Editorial copy column */}
          <Reveal delayMs={120} className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              eyebrow="About the Chambers"
              title="Thoughtful preparation. Principled advocacy."
            />

            <p className="mt-7 text-base sm:text-[1.05rem] leading-[1.8] text-[#333333]">
              {FIRM_CONFIG.leadAdvocate.shortBio}
            </p>

            <p className="mt-5 text-[15px] leading-[1.8] text-[#5A5F66]">
              Guided by the chambers&apos; founding ethos —{" "}
              <span className="font-serif italic text-[#101D35] text-lg">
                honor, justice, and integrity
              </span>{" "}
              — every client instruction is approached with methodical document
              review, candid assessment of remedies, and strict confidentiality.
            </p>

            {/* Key editable credential strip */}
            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#101D35]/12">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                  Qualification
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#101D35]">
                  {FIRM_CONFIG.leadAdvocate.qualifications[0].degree}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                  Bar Enrollment
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#101D35]">
                  {FIRM_CONFIG.leadAdvocate.barEnrollment.enrollmentNumber}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                  Practice Focus
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#101D35]">
                  Litigation, Dispute Resolution &amp; Legal Drafting
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                  Experience
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#101D35]">
                  {FIRM_CONFIG.leadAdvocate.experienceYears}
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <Link
                href="/about"
                className="link-editorial text-xs font-semibold uppercase tracking-[0.18em] text-[#101D35] hover:text-[#A6854D] transition-colors"
              >
                <span>Read Full Profile</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
