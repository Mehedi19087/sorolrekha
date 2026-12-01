import type { Metadata } from "next";
import { Suspense } from "react";
import { Hind_Siliguri, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { MetaPixel } from "@/components/MetaPixel";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE_CONFIG } from "@/data/site";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sorolrekhaacademy.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sorolrekha Academy | জাতীয় বিশ্ববিদ্যালয় অনার্স গণিত কোর্স (১ম–৪র্থ বর্ষ)",
    template: "%s | Sorolrekha Academy",
  },
  description:
    "Sorolrekha Academy (সরলরেখা একাডেমি) — National University Honours Mathematics (1st to 4th Year) online courses. Learn Calculus, Real Analysis, Linear Algebra, ODE & Applied Math conceptually.",
  keywords: [
    "Sorolrekha Academy",
    "সরলরেখা একাডেমি",
    "National University Honours Mathematics",
    "NU Math Online Course",
    "অনার্স গণিত কোর্স",
    "Real Analysis NU",
    "Calculus 1 NU",
    "Honours Math Suggestion Bangladesh",
  ],
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: "en_US",
    url: siteUrl,
    siteName: "Sorolrekha Academy",
    title: "Sorolrekha Academy | NU Honours Mathematics (1st–4th Year)",
    description:
      "অনার্স গণিত বিভাগের ১ম থেকে ৪র্থ বর্ষের শিক্ষার্থীদের বিশ্বস্ত সঙ্গী। কনসেপ্ট বুঝে গণিত শিখুন।",
    images: [
      {
        url: "/logo.jpg",
        width: 720,
        height: 720,
        alt: "Sorolrekha Academy Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sorolrekha Academy | NU Honours Mathematics",
    description:
      "National University Honours Mathematics 1st to 4th Year conceptual online courses.",
    images: ["/logo.jpg"],
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Sorolrekha Academy",
    alternateName: "সরলরেখা একাডেমি",
    url: siteUrl,
    logo: `${siteUrl}/logo.jpg`,
    foundingDate: SITE_CONFIG.foundedYear,
    description: SITE_CONFIG.tagline.en,
    email: SITE_CONFIG.contact.email,
    telephone: `+${SITE_CONFIG.contact.phoneRaw}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chandpur",
      addressCountry: "BD",
    },
    sameAs: [
      SITE_CONFIG.contact.facebookUrl,
      SITE_CONFIG.contact.youtubeUrl,
      SITE_CONFIG.contact.playStoreUrl,
    ],
  };

  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
