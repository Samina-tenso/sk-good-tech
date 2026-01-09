import React from "react";
import type { Metadata } from "next";
import Script from 'next/script'
import { IBM_Plex_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Loading from "./loading";
import Footer from "./components/Footer";
import NavigationWrapper from "./components/Nav/navWrapper";
const IbmPlexSans = IBM_Plex_Sans({
  weight: ["200", "400", "700"],
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
});

const InterFont = Inter({
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SK Good Tech",
  description: "Website for SK Good Tech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SK Good Tech',
    url: 'https://www.skgood.tech',
    logo: 'https://www.skgood.tech/logo.png',
  }

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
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
