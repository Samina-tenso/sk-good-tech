"use server";
import Ingress from "./components/Ingress";
import Services from "./components/Services";
import Hero from "./components/Hero";
import Cases from "./components/Cases";
import Cta from "./components/Cta";
import ScrollToHash from "../app/utils/scrollToHash";
import { fetchAllCases } from "./data/cases";
import { CaseDataProps } from "./types";

const getCases = async () => {
  try {
    const cases: CaseDataProps[] = await fetchAllCases()
      .then((data) => data)
      .catch((error) => {
        console.error("Error fetching cases:", error);
        return [];
      });
    return cases;
  } catch (error) {
    console.error("Error in getCases:", error);
    return [];
  }
};

export default async function Home() {
  const cases = await getCases();
  return (
    <div className="font-sans min-h-screen bg-stone-50 z-0 ">
      <ScrollToHash />
      <main className="pb-section-y-mobile md:pb-section-y">
        <Hero />
        <Ingress />
        <Services />
        <Cases cases={cases} />

        <Cta />
      </main>
    </div>
  );
}
