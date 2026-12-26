import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="py-24 lg:py-28 bg-[#F0EEE7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A6854D]">
              Schedule a Discussion
            </p>
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
          </div>

          <h2
            id="cta-heading"
            className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-normal leading-[1.15] text-[#101D35]"
          >
            Need Legal Guidance? Let&apos;s Discuss Your Matter.
          </h2>

          <p className="mt-5 text-base leading-[1.75] text-[#5A5F66] max-w-2xl mx-auto">
            Reach out to request an initial consultation at our Shivajinagar,
            Pune chambers or submit a brief enquiry. Please refrain from sharing
            confidential case documents via the public form.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact#enquiry-form"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#101D35] text-[#F8F7F3] hover:bg-[#18294A] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            </Link>

            <a
              href={FIRM_CONFIG.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#101D35]/25 text-[#101D35] hover:border-[#C5A46D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C5A46D]" strokeWidth={1.6} aria-hidden="true" />
              <span>{FIRM_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
