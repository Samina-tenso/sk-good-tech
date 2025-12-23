import React from "react";
import Image from "next/image";
import { fetchCaseBySlug, getCaseSlugs } from "../../data/cases";
import { CaseBackground, CaseNotFound, CaseContent } from "../../ui/cases";
import { BackgroundWrapper } from "../../ui/assets/index";

type Params = {
  params: Promise<{ slug: string }>;
};

export default async function CasePage(props: Params) {
  const params = await props.params;
  const caseData = await fetchCaseBySlug(params.slug)
    .then((data) => data)
    .catch((error) => {
      console.error("Error fetching case data:", error);
      return null;
    });
  if (!caseData) {
    return <CaseNotFound />;
  }

  return (
    <div id="case-page" className="relative w-full min-h-[100vh]  ">
      <div className="fixed inset-0 -z-20 h-[100vh] top-0 w-full">
        {caseData.image ? (
          <Image
            src={caseData.image}
            alt={caseData.title}
            fill
            priority
            sizes="w-full h-full"
            className="object-cover"
          />
        ) : (
          <BackgroundWrapper id="case-background-overlay " bgColor="transparent">
            <div className=" inset-0 w-full h-full  pointer-events-none bg-linear-to-b from-black from-0% via-teal-700 via-50% to-main-light to-100%" />
          </BackgroundWrapper>
        )}
      </div>
     
<div className=" h-fit relative z-10 ">
        <CaseBackground
          clientDetails={caseData.client}
          caseDetails={caseData.details}
        />
        <CaseContent {...caseData} />
      </div>
    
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
// section list array [bullet points
// if bullets > 1 then map over array and show each bullet point in a list item]
//else just show the text as a paragraph
