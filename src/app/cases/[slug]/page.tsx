import React from "react";
import { fetchCaseBySlug, getCaseSlugs } from "../../data/cases";
import { CaseBackground, CaseNotFound, CaseContent } from "../../ui/cases";
import {Background} from "../../ui/assets/index";
import {BackgroundWrapper} from "../../ui/assets/index";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function CasePage(props: Params) {
 
    const params = await props.params;
    const caseData = await fetchCaseBySlug(params.slug).then(data => data, ).catch(error => {
    console.error("Error fetching case data:", error);
    return null;
  });
  if (!caseData) {
    return <CaseNotFound />;
  }

    return (
      <div id="case-page" className="">
        <main className="relative">
          <CaseBackground
            clientDetails={caseData.client}
            caseDetails={caseData.details}
          />
         <BackgroundWrapper id="case-background-overlay " bgColor="transparent" >
         <div className="absolute inset-0 w-[100%] h-[100%] z-0 pointer-events-none bg-linear-to-b from-main-dark from-10% via-teal-700 via-40% to-main-light to-100%" />

         </BackgroundWrapper>
          <CaseContent {...caseData} />
        </main>
      </div>
    );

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
