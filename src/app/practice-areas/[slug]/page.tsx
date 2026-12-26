import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { PRACTICE_AREAS, getPracticeAreaBySlug } from "@/data/practiceAreas";
import { assetPath } from "@/lib/paths";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRACTICE_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) return { title: "Practice Area Not Found" };

  return {
    title: area.seoTitle,
    description: area.seoDescription,
    alternates: { canonical: `/practice-areas/${area.slug}` },
    openGraph: {
      title: area.seoTitle,
      description: area.seoDescription,
      images: [{ url: assetPath(area.image), alt: area.imageAlt }],
    },
  };
}

export default async function PracticeAreaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) notFound();

  const otherAreas = PRACTICE_AREAS.filter((a) => a.slug !== area.slug);
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Practice Areas", path: "/practice-areas" },
    { name: area.title, path: `/practice-areas/${area.slug}` },
  ]);
  const faqLd = area.faqs.length > 0 ? buildFaqJsonLd(area.faqs) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {/* Hero Header */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-24 bg-[#101D35] text-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Practice Areas", href: "/practice-areas" },
              { label: area.title },
            ]}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 border border-[#C5A46D]/60 text-[#C5A46D]">
                  <PracticeIcon iconKey={area.icon} className="w-5 h-5" />
                </span>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                  Practice Area {area.index} · {FIRM_CONFIG.city}
                </p>
              </div>
              <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.1]">
                {area.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-[1.75] text-[#F8F7F3]/80 max-w-2xl">
                {area.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#C5A46D]/30">
                <Image
                  src={assetPath(area.image)}
                  alt={area.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="py-20 lg:py-28 bg-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Primary Column */}
            <div className="lg:col-span-8">
              <h2 className="font-serif text-3xl text-[#101D35]">Overview</h2>
              <div className="mt-5 space-y-5 text-base leading-[1.85] text-[#333333]">
                {area.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Matters Handled */}
              <div className="mt-14 pt-10 border-t border-[#101D35]/15">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35]">
                  Types of Matters Handled
                </h2>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {area.mattersHandled.map((matter) => (
                    <li
                      key={matter}
                      className="flex items-start gap-3 text-sm leading-[1.65] text-[#333333] pb-3 border-b border-[#101D35]/10"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#C5A46D] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{matter}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Services */}
              <div className="mt-14 pt-10 border-t border-[#101D35]/15">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35]">
                  Relevant Legal Services
                </h2>
                <ol className="mt-6 space-y-4">
                  {area.services.map((service, idx) => (
                    <li
                      key={service}
                      className="flex items-baseline gap-4 pb-4 border-b border-[#101D35]/10"
                    >
                      <span className="text-xs font-medium tracking-[0.18em] text-[#A6854D] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] leading-relaxed text-[#333333]">
                        {service}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Forums */}
              <div className="mt-14 pt-10 border-t border-[#101D35]/15">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35]">
                  Forums &amp; Proceedings
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-[#5A5F66]">
                  {area.applicableForums.map((forum) => (
                    <li key={forum} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#101D35] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{forum}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* FAQs */}
              {area.faqs.length > 0 && (
                <div className="mt-14 pt-10 border-t border-[#101D35]/15">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35]">
                    General Procedural Questions
                  </h2>
                  <div className="mt-6 space-y-6">
                    {area.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="bg-white border border-[#101D35]/12 p-6"
                      >
                        <h3 className="font-serif text-xl text-[#101D35]">
                          {faq.question}
                        </h3>
                        <p className="mt-2.5 text-sm leading-[1.75] text-[#5A5F66]">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-12 pt-8 border-t border-[#101D35]/15">
                <Link
                  href="/practice-areas"
                  className="link-editorial text-xs font-semibold uppercase tracking-[0.16em] text-[#101D35] hover:text-[#A6854D]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Back to All Practice Areas</span>
                </Link>
              </div>
            </div>

            {/* Sticky Enquiry Sidebar */}
            <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-28 lg:self-start">
              <div className="bg-[#101D35] text-[#F8F7F3] p-8 border border-[#C5A46D]/25">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A46D]">
                  Confidential Consultation
                </p>
                <h2 className="mt-3 font-serif text-2xl font-normal">
                  Discuss a {area.shortTitle} Matter
                </h2>
                <p className="mt-3 text-sm leading-[1.7] text-[#F8F7F3]/75">
                  Request an appointment to review your facts, notices, or
                  agreement with our chambers in Shivajinagar, {FIRM_CONFIG.city}.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href={`/contact?area=${encodeURIComponent(area.title)}#enquiry-form`}
                    className="inline-flex items-center justify-center gap-2 bg-[#C5A46D] text-[#101D35] hover:bg-[#D9C093] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={FIRM_CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-2 border border-[#F8F7F3]/25 text-[#F8F7F3] hover:border-[#C5A46D] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                    <span>{FIRM_CONFIG.phoneDisplay}</span>
                  </a>
                  <WhatsAppButton
                    topic={area.title.toLowerCase()}
                    label="WhatsApp Enquiry"
                    className="!text-[#F8F7F3] !border-[#F8F7F3]/25 hover:!border-[#C5A46D]"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#101D35]/12 p-7">
                <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                  Other Practice Areas
                </h3>
                <ul className="mt-4 divide-y divide-[#101D35]/10">
                  {otherAreas.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/practice-areas/${other.slug}`}
                        className="py-3 flex items-center justify-between text-sm text-[#333333] hover:text-[#101D35] transition-colors group"
                      >
                        <span>{other.title}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#C5A46D] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
