import React from "react";
import { fetchCaseBySlug, getCaseSlugs } from "../../data/cases";
// Update the import path if the components are located elsewhere, for example:
import { CaseBackground, CaseNotFound, CaseContent } from "../../ui/cases";
import Background from "@/app/ui/assets/Background";
import Cta from "@/app/components/Cta";
type Params = {
  params: Promise<{ slug: string }>;
};

export async function CasePage(props: Params) {
  try {
    const params = await props.params;
    const caseData = await fetchCaseBySlug(params.slug);
    console.log("Fetched caseData:", caseData);
    if (!caseData) {
      return <CaseNotFound />;
    }

    console.log("Raw caseData:", caseData);
    console.log("Case Details:", caseData.details);

    return (
      <div id="case-page" className="">
        <main className="relative">
          <CaseBackground
            clientDetails={caseData.client}
            caseDetails={caseData.details}
          />
          <div
            id="case-background-overlay"
            className="sticky top-0 left-0 w-full h-[80vh] bg-black -z-10"
          >
            <Background
              lineColor="#ffffff"
              position="absolute"
              patternId="case-bg-tile"
            />
            <div
              className={`absolute inset-0 w-[100%] h-[100%] z-1 pointer-events-none bg-radial from-transparent to-[#000000]`}
            />
          </div>
          <CaseContent {...caseData} />
        </main>
      </div>
    );
  } catch (error) {
    console.error("Error fetching case data:", error);
    return <CaseNotFound />;
  }
}
export async function generateStaticParams() {
  const slugs = await getCaseSlugs();
  return slugs.map((slug) => ({ slug }));
}
// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const caseData = await fetchCaseBySlug(resolvedParams.slug);

  return {
    title: caseData ? `${caseData.title} - SK Good Tech` : "Case Not Found",
  };
}
export default CasePage;
// section list array [bullet points
// if bullets > 1 then map over array and show each bullet point in a list item]
//else just show the text as a paragraph
