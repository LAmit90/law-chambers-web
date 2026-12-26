import { WHY_CHOOSE_US } from "@/data/practiceAreas";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="py-24 lg:py-32 bg-[#101D35] text-[#F8F7F3]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A disciplined standard of legal counsel."
              description="Every engagement is built on preparation, transparent communication, and ethical conduct — without exaggerated claims or unnecessary complexity."
              tone="light"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
              {WHY_CHOOSE_US.map((item, idx) => (
                <Reveal
                  key={item.number}
                  delayMs={(idx % 2) * 80}
                  className="pt-6 border-t border-[#F8F7F3]/15"
                >
                  <span className="text-xs font-medium tracking-[0.2em] text-[#C5A46D]">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-normal text-[#F8F7F3]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#F8F7F3]/72">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
