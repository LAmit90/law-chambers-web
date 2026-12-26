import { FIRM_CONFIG } from "@/config/firm";

export function buildLegalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: FIRM_CONFIG.legalName,
    url: FIRM_CONFIG.siteUrl,
    telephone: FIRM_CONFIG.phoneDisplay,
    description:
      "Litigation and legal advisory chambers in Shivajinagar, Pune assisting individuals and businesses in civil, criminal, commercial, property, family, consumer, contract, and banking disputes.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nakoda Court, Shivajinagar",
      addressLocality: FIRM_CONFIG.city,
      addressRegion: FIRM_CONFIG.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: FIRM_CONFIG.city,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    priceRange: "Consultation by appointment",
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${FIRM_CONFIG.siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
