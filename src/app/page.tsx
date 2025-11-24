"use client";
import Ingress from "./components/Ingress";
import Services from "./components/Services";
import Hero from "./components/Hero";
import Cases from "./ui/cases/CaseGrid";
import Cta from "./components/Cta";
import ScrollToHash from "../app/utils/scrollToHash";

export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-stone-50 z-0 ">
      <ScrollToHash />
      <main className="pb-section-y-mobile md:pb-section-y">
        <Hero />
        <Ingress />
        <Cases />
        <Services />
        <Cta />
      </main>
    </div>
  );
}
