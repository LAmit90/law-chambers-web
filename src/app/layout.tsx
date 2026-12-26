import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { FIRM_CONFIG } from "@/config/firm";
import { assetPath } from "@/lib/paths";
import { buildLegalServiceJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BciDisclaimer } from "@/components/layout/BciDisclaimer";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(FIRM_CONFIG.siteUrl),
  title: {
    default: `${FIRM_CONFIG.legalName} | Advocates & Legal Counsel, ${FIRM_CONFIG.city}`,
    template: `%s | ${FIRM_CONFIG.shortName}`,
  },
  description: `Litigation and legal advisory chambers in Shivajinagar, ${FIRM_CONFIG.city}. Civil litigation, criminal law, corporate & commercial law, property disputes, family law, consumer protection, contract drafting, and banking disputes.`,
  keywords: [
    `Advocate in ${FIRM_CONFIG.city}`,
    `Law firm in Shivajinagar ${FIRM_CONFIG.city}`,
    `Civil lawyer in ${FIRM_CONFIG.city}`,
    `Property dispute lawyer in ${FIRM_CONFIG.city}`,
    `Criminal lawyer in ${FIRM_CONFIG.city}`,
    `Corporate lawyer in ${FIRM_CONFIG.city}`,
    `Family lawyer in ${FIRM_CONFIG.city}`,
    `Banking dispute lawyer in ${FIRM_CONFIG.city}`,
    `Legal documentation ${FIRM_CONFIG.city}`,
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: FIRM_CONFIG.legalName,
    title: `${FIRM_CONFIG.legalName} | Advocates in ${FIRM_CONFIG.city}`,
    description:
      "Trusted legal counsel and structured representation across civil, criminal, commercial, property, family, consumer, contract, and banking matters in Pune.",
    images: [
      {
        url: assetPath("/images/hero-chambers.webp"),
        width: 1920,
        height: 1080,
        alt: `${FIRM_CONFIG.legalName} chambers interior`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${FIRM_CONFIG.legalName} | Advocates in ${FIRM_CONFIG.city}`,
    description:
      "Litigation and legal advisory chambers in Shivajinagar, Pune.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#101D35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLegalServiceJsonLd();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-[#F8F7F3] text-[#333333] min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#101D35] focus:text-[#F8F7F3] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>

        <Footer />
        <BciDisclaimer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
