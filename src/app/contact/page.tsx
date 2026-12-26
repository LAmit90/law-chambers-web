import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: `Contact & Book a Consultation | ${FIRM_CONFIG.city}`,
  description: `Contact ${FIRM_CONFIG.legalName} at Nakoda Court, Shivajinagar, ${FIRM_CONFIG.city}. Phone ${FIRM_CONFIG.phoneDisplay}, office hours Mon–Sat 10 AM–8 PM, Google Maps directions, WhatsApp, and consultation enquiry form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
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
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="mt-10 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A46D]">
                Contact the Chambers
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1]">
              Arrange a consultation or make an enquiry.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-[1.75] text-[#F8F7F3]/78 max-w-2xl">
              Visit our office at Nakoda Court, Shivajinagar, {FIRM_CONFIG.city},
              reach us directly by phone or WhatsApp, or send a brief summary
              using the consultation form below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Contact details column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="border-t border-[#101D35]/15 divide-y divide-[#101D35]/15">
                <div className="py-6 flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[#A6854D] shrink-0 mt-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                      Office Address
                    </h2>
                    <address className="not-italic mt-2.5 text-sm leading-[1.75] text-[#101D35]">
                      {FIRM_CONFIG.legalName}
                      {FIRM_CONFIG.officeAddressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={FIRM_CONFIG.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#101D35] hover:text-[#A6854D] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="py-6 flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-[#A6854D] shrink-0 mt-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                      Phone
                    </h2>
                    <a
                      href={FIRM_CONFIG.phoneHref}
                      className="mt-2 block font-serif text-2xl text-[#101D35] hover:text-[#A6854D] transition-colors"
                    >
                      {FIRM_CONFIG.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-[#5A5F66]">
                      Tap to call directly during office hours.
                    </p>
                  </div>
                </div>

                <div className="py-6 flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-[#A6854D] shrink-0 mt-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                      Email
                    </h2>
                    <a
                      href={FIRM_CONFIG.emailHref}
                      className="mt-2 block text-sm font-medium text-[#101D35] hover:text-[#A6854D] transition-colors break-all"
                    >
                      {FIRM_CONFIG.emailDisplay}
                    </a>
                    <p className="mt-1 text-xs text-[#5A5F66]">
                      [Replace with verified chambers email address]
                    </p>
                  </div>
                </div>

                <div className="py-6 flex items-start gap-4">
                  <Clock
                    className="w-5 h-5 text-[#A6854D] shrink-0 mt-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6854D]">
                      Office Hours
                    </h2>
                    <dl className="mt-2.5 space-y-1.5 text-sm">
                      {FIRM_CONFIG.officeHours.map((row) => (
                        <div
                          key={row.days}
                          className="flex flex-wrap justify-between gap-2"
                        >
                          <dt className="text-[#101D35] font-medium">{row.days}</dt>
                          <dd className="text-[#5A5F66]">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={FIRM_CONFIG.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#101D35] text-[#F8F7F3] hover:bg-[#18294A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Call Chambers</span>
                </a>
                <WhatsAppButton label="WhatsApp" className="flex-1" />
              </div>

              {/* Embedded Map */}
              <div className="border border-[#101D35]/15 bg-[#F0EEE7]">
                <div className="relative h-72 w-full">
                  <iframe
                    title={`${FIRM_CONFIG.legalName} — Shivajinagar, ${FIRM_CONFIG.city} location map`}
                    src={FIRM_CONFIG.mapsEmbedUrl}
                    className="absolute inset-0 w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="px-4 py-3 border-t border-[#101D35]/10 flex items-center justify-between gap-4 text-xs">
                  <span className="text-[#5A5F66]">
                    Nakoda Court, Shivajinagar, {FIRM_CONFIG.city}
                  </span>
                  <a
                    href={FIRM_CONFIG.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#101D35] hover:text-[#A6854D] shrink-0"
                  >
                    Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white border border-[#101D35]/12 p-10 text-sm text-[#5A5F66]">
                    Loading consultation form…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
