import React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { Suspense } from "react";
import Loading from "./loading";
import Footer from "./components/Footer";
import NavigationWrapper from "./components/Nav/navWrapper";
// Fonts are self-hosted: Google Fonts intermittently serves font URLs that
// Turbopack's next/font/google loader cannot parse, which breaks the build.
const IbmPlexSans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-200-normal.woff2", weight: "200" },
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-ibm-plex-sans",
});

const InterFont = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.skgood.tech"),
  title: {
    default:
      "SK Good Tech - Expert Data Engineering, AI & Machine Learning Solutions",
    template: "%s | SK Good Tech",
  },
  description:
    "SK Good Tech delivers production-grade AI, Machine Learning, data engineering, and analytics platforms. Expert consulting in ML systems, data platforms, cloud infrastructure, and software engineering at scale.",
  keywords: [
    "data engineering",
    "machine learning",
    "AI solutions",
    "analytics platforms",
    "business intelligence",
    "cloud infrastructure",
    "DevOps",
    "data platforms",
    "ML consulting",
    "software engineering",
    "NLP",
    "LLM",
    "data warehousing",
    "feature engineering",
    "production ML systems",
  ],
  authors: [{ name: "SK Good Tech" }],
  creator: "SK Good Tech",
  publisher: "SK Good Tech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.skgood.tech",
    title:
      "SK Good Tech - Expert Data Engineering, AI & Machine Learning Solutions",
    description:
      "Production-grade AI, Machine Learning, and data engineering solutions that drive measurable business outcomes. Expert consulting in ML systems, analytics, and cloud infrastructure.",
    siteName: "SK Good Tech",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "SK Good Tech Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SK Good Tech - Expert Data Engineering, AI & ML Solutions",
    description:
      "Production-grade AI, Machine Learning, and data engineering solutions that scale and drive results.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google5e45c9ac7c0f2e5b",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.skgood.tech",
    name: "SK Good Tech",
    alternateName: "SK Good Tech AB",
    url: "https://www.skgood.tech",
    logo: "https://www.skgood.tech/logo.png",
    description:
      "Expert data engineering, AI, machine learning, and software engineering consulting services delivering production-grade solutions at scale.",
    areaServed: {
      "@type": "Country",
      name: "Global",
    },
    serviceType: [
      "Data Engineering",
      "Machine Learning",
      "Artificial Intelligence",
      "Analytics & Business Intelligence",
      "Cloud Infrastructure",
      "DevOps",
      "Software Engineering",
    ],
    knowsAbout: [
      "Machine Learning",
      "Data Engineering",
      "Cloud Computing",
      "Artificial Intelligence",
      "Business Intelligence",
      "Data Analytics",
      "Software Engineering",
      "DevOps",
    ],
    sameAs: [
      // Add your social media profiles here when available
    'https://www.linkedin.com/company/skgoodtech',
      // 'https://github.com/skgoodtech',
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "SE",
    },
  };

  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#000000" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <link rel="canonical" href="https://www.skgood.tech" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="48x48"
          href="/favicon-48x48.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="128x128"
          href="/favicon-128x128.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-TileImage" content="/mstile-150x150.png" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="SK Good Tech" />
        <meta
          property="og:description"
          content="Production-grade AI, Machine Learning, and data engineering solutions that drive measurable business outcomes."
        />
        <meta name="description" content="SK Good Tech - Your tech solutions" />
        <meta property="og:title" content="SK Good Tech" />
        <meta property="og:image" content="https://www.skgood.tech/logo.png" />
        <meta property="og:url" content="https://www.skgood.tech" />
        <Script id="organization-json-ld" type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </Script>
      </head>
      <body
        className={` w-full min-h-screen  ${IbmPlexSans.variable} ${InterFont.variable}`}
      >
        {" "}
        <NavigationWrapper />
        <Suspense fallback={<Loading />}>{children}</Suspense>
        <Footer />
      </body>
    </html>
  );
}
