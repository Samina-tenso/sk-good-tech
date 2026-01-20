import React from "react";
import Image from "next/image";
import Script from "next/script";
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

  // JSON-LD structured data for the case study
  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: caseData.title,
    description: caseData.abstract,
    image: caseData.image,
    datePublished: `${caseData.details.year}`,
    author: {
      "@type": "ProfessionalService",
      name: "SK Good Tech",
    },
    publisher: {
      "@type": "ProfessionalService",
      name: "SK Good Tech",
      logo: {
        "@type": "ImageObject",
        url: "https://www.skgood.tech/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.skgood.tech/cases/${params.slug}`,
    },
    keywords: caseData.details.services.join(", "),
    articleSection: caseData.details.industry,
  };

  return (
    <div id="case-page" className="relative w-full min-h-[100vh]  ">
      <Script
        id="case-study-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <div className="fixed inset-0 -z-20 h-[100vh] top-0 w-full overflow-hidden">
        {caseData.image ? (
          <>
            <BackgroundWrapper
              id="case-background-image-overlay"
              bgColor="main-dark"
            />
            <Image
              src={caseData.image}
              alt={caseData.title}
              fill
              priority
              sizes="w-full h-full"
              className="object-cover"
            />
          </>
        ) : (
          <BackgroundWrapper
            id="case-background-overlay"
            className="inset-0 w-full h-full  pointer-events-none bg-linear-to-b from-main-dark from-0% via-teal-700 via-50% to-main-light to-100%"
          />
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
// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const caseData = await fetchCaseBySlug(resolvedParams.slug);

  if (!caseData) {
    return {
      title: "Case Not Found",
      description: "The requested case study could not be found.",
    };
  }

  return {
    title: caseData.title,
    description: caseData.abstract,
    keywords: [
      ...caseData.details.services,
      caseData.details.industry,
      "case study",
      "success story",
      "client work",
    ],
    openGraph: {
      title: `${caseData.title} | SK Good Tech`,
      description: caseData.abstract,
      url: `https://www.skgood.tech/cases/${resolvedParams.slug}`,
      type: "article",
      images: caseData.image
        ? [
            {
              url: caseData.image,
              width: 1200,
              height: 630,
              alt: caseData.title,
            },
          ]
        : undefined,
      article: {
        publishedTime: `${caseData.details.year}-01-01`,
        authors: ["SK Good Tech"],
        tags: caseData.details.services,
      },
    },
    twitter: {
      card: "summary_large_image",
      title: caseData.title,
      description: caseData.abstract,
      images: caseData.image ? [caseData.image] : undefined,
    },
  };
}
// section list array [bullet points
// if bullets > 1 then map over array and show each bullet point in a list item]
//else just show the text as a paragraph
