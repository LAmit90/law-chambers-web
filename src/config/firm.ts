/**
 * Central editable configuration for the chambers website.
 *
 * Pre-filled ONLY with factual details present in this workspace
 * (firm name, locality, phone number, office hours, motto).
 * Every item marked with `[...]` is an editable placeholder and MUST be
 * replaced with verified details before production deployment.
 */

export const FIRM_CONFIG = {
  // Verified from workspace
  name: "Bhosale Law Chambers",
  legalName: "Bhosale Law Chambers Associates LLP",
  shortName: "Bhosale Law Chambers",
  monogram: "BL",
  motto: "Honor · Justice · Integrity",
  tagline: "Litigation & Legal Advisory",

  // Locality & contact (verified: Nakoda Court, Shivajinagar, Pune & +91 99707 74160 & hours)
  city: "Pune",
  state: "Maharashtra",
  country: "India",
  officeAddressLines: [
    "[Office / Suite No.], Nakoda Court",
    "Shivajinagar, Pune – [PIN Code]",
    "Maharashtra, India",
  ],
  officeAddressInline:
    "[Office / Suite No.], Nakoda Court, Shivajinagar, Pune – [PIN Code], Maharashtra, India",
  phoneDisplay: "+91 99707 74160",
  phoneHref: "tel:+919970774160",
  whatsappNumber: "919970774160", // Country code + digits, no spaces or +
  whatsappPrefill: (topic?: string) =>
    encodeURIComponent(
      topic
        ? `Hello, I would like to request a consultation regarding a ${topic} matter.`
        : "Hello, I would like to request an initial consultation with Bhosale Law Chambers Associates LLP."
    ),

  // Editable placeholders — do NOT fabricate unverified values
  emailDisplay: "[chambers-email@yourdomain.in]",
  emailHref: "mailto:chambers-email@yourdomain.in",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://lamit90.github.io/law-chambers-web",

  // Google Maps — Shivajinagar, Pune (Nakoda Court)
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Nakoda+Court+Shivajinagar+Pune+Maharashtra",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Nakoda+Court,Shivajinagar,Pune,Maharashtra&output=embed",

  // Office hours (verified from workspace)
  officeHours: [
    { days: "Monday – Saturday", hours: "10:00 AM – 8:00 PM" },
    { days: "Sunday", hours: "Closed (Prior appointment only)" },
  ],
  officeHoursShort: "Mon – Sat · 10:00 AM – 8:00 PM",

  // Lead Advocate Profile — ALL unverified details kept as editable placeholders
  leadAdvocate: {
    name: "[Advocate Full Name]",
    designation: "[Designation — e.g., Founding Partner / Advocate]",
    portraitSrc: "/images/advocate-portrait.webp",
    portraitIsPlaceholder: true,
    shortBio:
      "Bhosale Law Chambers Associates LLP is a litigation and legal advisory practice based at Nakoda Court, Shivajinagar, Pune. The chambers assists individuals, families, and businesses with diligent preparation, precise drafting, and thoughtful representation across civil, criminal, commercial, family, and banking disputes.",
    fullBio: [
      "[Insert full verified biography of the lead advocate or partners here — outlining background, legal training, and core areas of focus in Pune and Maharashtra courts.]",
      "At Bhosale Law Chambers Associates LLP, every instruction begins with a careful reading of documents, applicable statutes, and relevant judicial precedent. We believe sound legal counsel depends on candid advice, realistic assessment of procedural options, and transparent communication at every stage of a matter.",
      "The chambers represents individuals, homeowners, professionals, and commercial enterprises, maintaining strict confidentiality and adherence to the ethical standards laid down by the Bar Council of India.",
    ],
    qualifications: [
      {
        degree: "[Law Degree — e.g., LL.B. / B.A. LL.B.]",
        institution: "[University / Law College Name]",
        year: "[Year]",
      },
      {
        degree: "[Postgraduate / Diploma — Optional]",
        institution: "[Institution Name]",
        year: "[Year]",
      },
    ],
    barEnrollment: {
      council: "[State Bar Council — e.g., Bar Council of Maharashtra & Goa]",
      enrollmentNumber: "[Enrollment No. XXX/YYYY]",
      yearOfEnrollment: "[Year]",
      sanadStatus: "[Practice Certificate / Bar Association Details]",
    },
    experienceYears: "[X+ Years — Replace with verified figure]",
    courtsAndForums: [
      "[Primary Trial & District Courts — e.g., District & Sessions Court, Pune]",
      "[High Court / Appellate Forums — verify before listing]",
      "[Tribunals & Commissions — e.g., DRT, Consumer Commissions, Family Court]",
      "[Arbitration & Alternative Dispute Resolution Forums]",
    ],
    philosophy: [
      {
        number: "01",
        title: "Careful Preparation",
        description:
          "Every factual record, agreement, and statutory provision is examined thoroughly before notices are issued or pleadings are drafted.",
      },
      {
        number: "02",
        title: "Clear, Candid Advice",
        description:
          "Clients receive straightforward explanations of legal remedies, procedural timelines, potential risks, and practical options.",
      },
      {
        number: "03",
        title: "Ethical Conduct",
        description:
          "All matters are handled with discretion, conflict checks, and faithful observance of professional conduct rules under the Advocates Act, 1961.",
      },
      {
        number: "04",
        title: "Disciplined Drafting",
        description:
          "Pleadings, contracts, notices, and replies are drafted with precision, clarity, and structure suited to the forum.",
      },
    ],
  },

  // Social links — editable placeholders
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/", placeholder: true },
    { label: "X (Twitter)", href: "https://x.com/", placeholder: true },
  ],

  // Navigation items
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Practice Areas", href: "/practice-areas" },
    { label: "Our Expertise", href: "/expertise" },
    { label: "Contact", href: "/contact" },
  ],

  // Footer SEO note (compliant, non-promotional)
  bciNotice:
    "As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. By visiting this website, you acknowledge that you are seeking information about Bhosale Law Chambers Associates LLP of your own accord, and that nothing on this website constitutes legal advice, solicitation, or an advocate–client relationship.",
} as const;
