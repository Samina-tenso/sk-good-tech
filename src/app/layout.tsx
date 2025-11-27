import React from "react";
import type { Metadata } from "next";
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
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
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
