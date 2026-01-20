import { fetchAllCases } from "../data/cases";
import { Breadcrumbs } from "../ui/buttons";
import { CaseCard, CaseGrid, CaseLink } from "../ui/cases";

interface Metadata {
  title: string;
  description: string;
  keywords: string[];
  openGraph: {
    title: string;
    description: string;
    url: string;
  };
}

export default async function casesPage() {
  const cases = await fetchAllCases();
  if (!cases || cases.length === 0) {
    return <p>No cases found.</p>;
  }

  return (
    <section
      id="cases-page"
      className="bg-main-dark relative px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
    >
      <div className="flex flex-col text-main-light pb-16 mt-[16vh] md:pb-24 ">
        <Breadcrumbs color="main-light" />
        <h1 className="text-primary font-family-primary mr-auto text-left ">
          All Cases
        </h1>
      </div>

      <CaseGrid
        id="cases-grid"
        cases={cases}
        bgColor={"bg-main-dark"}
        props={""}
      >
        {cases.map((c, index) => (
          <CaseCard
            title={c.title}
            abstract={c.abstract}
            image={c.image}
            linkTarget={`cases/${c.slug}`}
            key={index}
          >
            <CaseLink
              id={`view-case-${c.slug}`}
              color="var(--color-main-light)"
              text="View Case"
            ></CaseLink>
          </CaseCard>
        ))}
      </CaseGrid>
    </section>
  );
}

export const CasesMetadata: Metadata = {
  title: "Case Studies - Real-World AI & ML Solutions",
  description:
    "Explore our case studies showcasing production ML systems, data engineering platforms, and AI solutions deployed at global scale for companies like H&M, Volvo, and enterprise tech leaders.",
  keywords: [
    "ML case studies",
    "AI success stories",
    "data engineering examples",
    "production ML systems",
    "machine learning implementation",
    "enterprise AI solutions",
  ],
  openGraph: {
    title: "Case Studies - Real-World AI & ML Solutions | SK Good Tech",
    description:
      "See how we deliver production ML systems, data platforms, and AI solutions at scale.",
    url: "https://www.skgood.tech/cases",
  },
};
