import type { Metadata } from "next";
import Link from "next/link";
import { FIRM_CONFIG } from "@/config/firm";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy & Bar Council Notice",
  description: `Privacy policy, data handling note, and Bar Council of India Rule 36 compliance disclaimer for ${FIRM_CONFIG.legalName}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <section className="pt-32 lg:pt-40 pb-14 bg-[#101D35] text-[#F8F7F3]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <h1 className="mt-8 font-serif text-4xl sm:text-5xl font-normal leading-[1.12]">
            Privacy Policy &amp; Regulatory Disclaimer
          </h1>
          <p className="mt-4 text-sm text-[#F8F7F3]/70">
            Last updated: [Insert Launch Date] · {FIRM_CONFIG.legalName}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7F3]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-12 text-[15px] leading-[1.85] text-[#333333]">
          <div>
            <h2 className="font-serif text-2xl text-[#101D35]">
              1. Bar Council of India Compliance Notice
            </h2>
            <p className="mt-3 text-[#5A5F66]">{FIRM_CONFIG.bciNotice}</p>
            <p className="mt-3 text-[#5A5F66]">
              Information provided on this website is general in nature and is
              not intended to be a substitute for tailored legal advice. Visitors
              should consult a qualified advocate regarding specific facts and
              applicable law before acting or refraining from acting.
            </p>
          </div>

          <div className="pt-8 border-t border-[#101D35]/12">
            <h2 className="font-serif text-2xl text-[#101D35]">
              2. Information Collected Through the Enquiry Form
            </h2>
            <p className="mt-3 text-[#5A5F66]">
              When you voluntarily submit a consultation enquiry through our{" "}
              <Link
                href="/contact"
                className="underline underline-offset-2 text-[#101D35]"
              >
                Contact page
              </Link>
              , we collect only the basic contact details you provide: full
              name, phone number, email address, selected practice area, and a
              brief summary of your enquiry.
            </p>
            <p className="mt-3 text-[#5A5F66]">
              We intentionally do not offer file upload fields on the public
              contact form. Please do not submit sensitive personal
              identification numbers, financial credentials, medical records, or
              confidential legal documents through the website.
            </p>
          </div>

          <div className="pt-8 border-t border-[#101D35]/12">
            <h2 className="font-serif text-2xl text-[#101D35]">
              3. Purpose &amp; Use of Information
            </h2>
            <p className="mt-3 text-[#5A5F66]">
              Enquiry details are used solely to review scheduling requests,
              perform preliminary conflict checks where applicable, and respond
              to your request for a consultation. We do not sell, rent, or trade
              personal contact information with third-party marketers.
            </p>
          </div>

          <div className="pt-8 border-t border-[#101D35]/12">
            <h2 className="font-serif text-2xl text-[#101D35]">
              4. No Advocate–Client Relationship
            </h2>
            <p className="mt-3 text-[#5A5F66]">
              Transmission or receipt of information via this website, email,
              WhatsApp, or the consultation enquiry form does not create an
              advocate–client relationship. Formal engagement occurs only upon
              written confirmation and completion of conflict checks.
            </p>
          </div>

          <div className="pt-8 border-t border-[#101D35]/12">
            <h2 className="font-serif text-2xl text-[#101D35]">
              5. Local Storage &amp; External Links
            </h2>
            <p className="mt-3 text-[#5A5F66]">
              This website uses minimal browser local storage solely to remember
              your acknowledgement of the Bar Council disclaimer banner. Links to
              external websites (such as Google Maps, WhatsApp, or social
              profiles) are governed by the respective third-party privacy
              policies.
            </p>
          </div>

          <div className="pt-8 border-t border-[#101D35]/12">
            <h2 className="font-serif text-2xl text-[#101D35]">
              6. Contact for Privacy Questions
            </h2>
            <p className="mt-3 text-[#5A5F66]">
              For questions concerning this notice or to request deletion of a
              submitted enquiry, please contact {FIRM_CONFIG.legalName} at{" "}
              <a
                href={FIRM_CONFIG.phoneHref}
                className="text-[#101D35] font-medium hover:underline"
              >
                {FIRM_CONFIG.phoneDisplay}
              </a>{" "}
              or{" "}
              <a
                href={FIRM_CONFIG.emailHref}
                className="text-[#101D35] font-medium hover:underline"
              >
                {FIRM_CONFIG.emailDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
