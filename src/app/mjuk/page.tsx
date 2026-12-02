import type { Metadata } from "next";
import localFont from "next/font/local";
import MjukPage from "./MjukPage";

// Self-hosted: see the note in app/layout.tsx.
const lora = localFont({
  src: "../fonts/lora-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Mjuk – en AI som lyssnar",
  description:
    "Mjuk är en prototyp från SK Good Tech. Prata eller skriv om din dag, få en kort dagbok och hitta berättelser och tips från andra i samma situation.",
  alternates: { canonical: "/mjuk" },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://www.skgood.tech/mjuk",
    siteName: "SK Good Tech",
    title: "Mjuk – en AI som lyssnar",
    description:
      "Prata eller skriv om din dag. Mjuk ställer en fråga i taget, gör en kort dagbok och visar hur andra i samma situation har gjort.",
    images: [
      {
        url: "/mjuk/mjuk-lyssnar.jpg",
        width: 1000,
        height: 1000,
        alt: "Mjuk, en grön filtfigur med svamphatt",
      },
    ],
  },
};

export default function Page() {
  return (
    <main className={lora.variable}>
      <MjukPage />
    </main>
  );
}
