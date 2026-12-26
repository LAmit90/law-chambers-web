import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { Reveal } from "@/components/ui/Reveal";

export function PracticeAreasGrid() {
  return (
    <section
      id="practice-areas"
      aria-labelledby="practice-areas-heading"
      className="py-24 lg:py-32 bg-[#F0EEE7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Practice Areas"
            title="Focused legal counsel across core domains."
            description="Advisory, drafting, and representation structured around Indian statutory frameworks and the specific facts of each matter."
          />

          <Link
            href="/practice-areas"
            className="link-editorial shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#101D35] hover:text-[#A6854D] transition-colors self-start lg:self-end"
          >
            <span>View All Practice Areas</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#101D35]/12 border border-[#101D35]/12">
          {PRACTICE_AREAS.map((area, index) => (
            <Reveal
              key={area.slug}
              delayMs={(index % 4) * 60}
              className="bg-[#F8F7F3] group h-full"
            >
              <Link
                href={`/practice-areas/${area.slug}`}
                className="flex flex-col justify-between h-full p-7 lg:p-8 transition-colors duration-300 hover:bg-[#101D35]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 border border-[#101D35]/15 text-[#A6854D] transition-colors duration-300 group-hover:border-[#C5A46D]/60 group-hover:text-[#C5A46D]">
                      <PracticeIcon iconKey={area.icon} className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.16em] text-[#5A5F66]/70 group-hover:text-[#C5A46D] transition-colors">
                      {area.index}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-[1.35rem] leading-[1.25] text-[#101D35] group-hover:text-[#F8F7F3] transition-colors">
                    {area.title}
                  </h3>

                  <p className="mt-3.5 text-sm leading-[1.7] text-[#5A5F66] group-hover:text-[#F8F7F3]/75 transition-colors">
                    {area.summary}
                  </p>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#101D35] group-hover:text-[#C5A46D] transition-colors">
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
