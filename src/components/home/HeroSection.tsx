import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { assetPath } from "@/lib/paths";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[92vh] lg:min-h-[94vh] flex items-center bg-[#101D35] overflow-hidden pt-20"
    >
      {/* Background photograph */}
      <Image
        src={assetPath("/images/hero-chambers.webp")}
        alt="Architectural interior of Bhosale Law Chambers library and study"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Restrained dark navy scrim for crisp editorial legibility */}
      <div
        className="absolute inset-0 bg-[#101D35]/72 md:bg-[linear-gradient(95deg,rgba(16,29,53,0.92)_0%,rgba(16,29,53,0.78)_48%,rgba(16,29,53,0.38)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5">
            <span className="h-px w-10 bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5A46D]">
              {FIRM_CONFIG.tagline} · {FIRM_CONFIG.city}, {FIRM_CONFIG.country}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="mt-7 font-serif text-[2.6rem] sm:text-5xl lg:text-[4rem] xl:text-[4.35rem] font-normal text-[#F8F7F3] leading-[1.09] tracking-[-0.02em]"
          >
            Trusted Legal Counsel. Strategic Solutions.{" "}
            <span className="italic text-[#D9C093]">Stronger Outcomes.</span>
          </h1>

          <p className="mt-7 text-base sm:text-lg leading-[1.75] text-[#F8F7F3]/82 max-w-xl">
            {FIRM_CONFIG.legalName} provides measured representation and legal
            advisory across civil, criminal, corporate, property, family, and
            banking matters — grounded in careful research, precise drafting,
            and unwavering professional integrity.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2.5 bg-[#C5A46D] text-[#101D35] hover:bg-[#D9C093] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              href="/practice-areas"
              className="inline-flex items-center justify-center gap-2.5 border border-[#F8F7F3]/40 text-[#F8F7F3] hover:border-[#C5A46D] hover:text-[#D9C093] px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] transition-colors"
            >
              <span>Explore Practice Areas</span>
            </Link>
          </div>

          {/* Quiet factual strip */}
          <dl className="mt-16 pt-8 border-t border-[#F8F7F3]/18 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                Chambers Location
              </dt>
              <dd className="mt-1.5 font-serif text-lg text-[#F8F7F3]">
                Nakoda Court, Shivajinagar
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                Consultation Hours
              </dt>
              <dd className="mt-1.5 font-serif text-lg text-[#F8F7F3]">
                {FIRM_CONFIG.officeHoursShort}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                Direct Chambers Line
              </dt>
              <dd className="mt-1.5 font-serif text-lg text-[#F8F7F3]">
                <a
                  href={FIRM_CONFIG.phoneHref}
                  className="hover:text-[#D9C093] transition-colors"
                >
                  {FIRM_CONFIG.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
