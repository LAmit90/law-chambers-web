import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#101D35] text-[#F8F7F3] border-t border-[#C5A46D]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Firm identity */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <BrandMark variant="light" />
              <div>
                <span className="block font-serif text-xl font-medium tracking-[0.02em] text-[#F8F7F3]">
                  {FIRM_CONFIG.legalName}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A46D] mt-0.5">
                  {FIRM_CONFIG.motto}
                </span>
              </div>
            </Link>
            <p className="mt-6 text-sm leading-[1.75] text-[#F8F7F3]/75 max-w-sm">
              Litigation and legal advisory chambers based at Nakoda Court,
              Shivajinagar, Pune — assisting individuals and commercial
              entities with preparation, precision drafting, and principled
              representation.
            </p>
            <div className="mt-6 flex items-center gap-5">
              {FIRM_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.14em] text-[#F8F7F3]/70 hover:text-[#C5A46D] transition-colors inline-flex items-center gap-1"
                >
                  {social.label}
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Chambers
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#F8F7F3]/75">
              {FIRM_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F8F7F3] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#F8F7F3] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Practice Areas
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F8F7F3]/75">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="hover:text-[#F8F7F3] transition-colors"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Office & Contact
            </h2>
            <div className="mt-5 space-y-4 text-sm text-[#F8F7F3]/75">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  {FIRM_CONFIG.officeAddressLines.map((line) => (
                    <span key={line} className="block leading-relaxed">
                      {line}
                    </span>
                  ))}
                  <a
                    href={FIRM_CONFIG.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] text-[#C5A46D] hover:text-[#D9C093] transition-colors"
                  >
                    View on Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-[#C5A46D] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={FIRM_CONFIG.phoneHref}
                  className="hover:text-[#F8F7F3] transition-colors"
                >
                  {FIRM_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  className="w-4 h-4 text-[#C5A46D] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={FIRM_CONFIG.emailHref}
                  className="hover:text-[#F8F7F3] transition-colors break-all"
                >
                  {FIRM_CONFIG.emailDisplay}
                </a>
              </div>

              <p className="pt-2 border-t border-[#F8F7F3]/10 text-xs text-[#F8F7F3]/60">
                {FIRM_CONFIG.officeHoursShort} · Sunday Closed
              </p>
            </div>
          </div>
        </div>

        {/* Bar Council compliance note */}
        <div className="mt-14 pt-8 border-t border-[#F8F7F3]/12">
          <p className="text-xs leading-[1.7] text-[#F8F7F3]/55 max-w-5xl">
            <strong className="font-medium text-[#C5A46D]/90">
              Bar Council of India Notice:{" "}
            </strong>
            {FIRM_CONFIG.bciNotice}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#F8F7F3]/55">
            <p>
              © {year} {FIRM_CONFIG.legalName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="hover:text-[#C5A46D] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="hover:text-[#C5A46D] transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
