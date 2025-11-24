import { get } from "http";
import { fetchAllCases } from "../data/cases";
import { CaseDataProps } from "../types";
import { createElement } from "react";
import { CaseCard } from "../ui/cases";
import { BaseLink } from "../ui/buttons";
import ArrowSVG from "../ui/assets/Arrow";
import batchArray from "../utils/batchArray";
export default async function casesPage() {
  const cases = await fetchAllCases(); // dont want to refetch on client side memoize data
  console.log("Cases Data:", cases); // Debug log

  if (!cases || cases.length === 0) {
    return <p>No cases found.</p>;
  }
  const numColumns = 3;
  const batched = batchArray({ cases, numColumns }); // ✅ Single call, no await needed

  // ✅ Debug with safety checks
  console.log("Batched Cases:", batched);
  console.log("First column cases count:", batched[0]?.cases?.length);

  if (batched[0]?.cases?.length > 0) {
    const firstCase = batched[0].cases[0];
    console.log("First Case:", firstCase);
    console.log("First Case Title:", firstCase.title);
    console.log("Available keys:", Object.keys(firstCase));
  } else {
    console.log("No cases in first column");
  }

  return (
    <section
      id="cases-page"
      className="px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <div>
        <div className="grid xs:grid-cols-1 sm:grid-cols-2  xl:grid-cols-4 divide-x-1 divide-zinc-200 ">
          <div
            id="column-1"
            className=" flex flex-col xl:flex-none w-full h-full"
          >
            <div className="sticky top-[4rem] aspect-square bg-black flex flex-col gap-y-24 justify-end p-8 text-stone-50 text-ingress">
              <h1>Cases</h1>
            </div>
          </div>
          <div
            id="column-2"
            className="flex flex-col xl:flex-none w-full h-full "
          >
            <div className=" hidden md:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
            <div className=" sticky top-[4rem] text-black aspect-[0.7]  aspect-square  flex flex-col gap-y-24 justify-between  p-0">
              {batched[0].cases.map((caseItem, index) => (
                <CaseCard
                  key={caseItem.slug || index}
                  title={caseItem.title}
                  abstract={caseItem.abstract}
                >
                  <BaseLink
                    key={"case-secondary-button"}
                    color="black"
                    linkTarget={`cases/${caseItem.slug}`}
                    text="Learn More"
                  >
                    <ArrowSVG color="currentColor" />
                  </BaseLink>
                </CaseCard>
              ))}
            </div>
            <div className="hidden xl:block pointer-events-none aspect-square  flex flex-col gap-y-24 justify-between  p-0"></div>
          </div>
          <div
            id="column-3"
            className="flex flex-col xl:flex-none w-full h-full "
          >
            <div className="hidden xl:block pointer-events-none  aspect-square flex flex-col gap-y-24  justify-between  p-0"></div>
            <div className="hidden xl:block pointer-events-none   aspect-square   flex flex-col gap-y-24 justify-between  p-0"></div>
            <div className=" sticky top-[4rem]   aspect-[0.7]  aspect-square flex flex-col gap-y-24 justify-between  p-0">
              {batched[1].cases.map((caseItem, index) => (
                <CaseCard
                  key={caseItem.slug || index}
                  title={caseItem.title}
                  abstract={caseItem.abstract}
                >
                  <BaseLink
                    key={"case-secondary-button"}
                    color="black"
                    linkTarget={`cases/${caseItem.slug}`}
                    text="Learn More"
                  >
                    <ArrowSVG color="currentColor" />
                  </BaseLink>
                </CaseCard>
              ))}
            </div>
            <div className="hidden xl:block pointer-events-none aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
          </div>
          <div
            id="column-4"
            className="flex flex-col md:flex-none w-full h-full"
          >
            <div className="hidden  xl:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
            <div className="hidden  xl:block  pointer-events-none aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
            <div className="hidden xl:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
            <div className=" sticky top-[4rem] aspect-[0.7]  aspect-square  flex flex-col gap-y-24 justify-between  p-0">
              {batched[2].cases.map((caseItem, index) => (
                <CaseCard
                  key={caseItem.slug || index}
                  title={caseItem.title}
                  abstract={caseItem.abstract}
                >
                  <BaseLink
                    key={"case-secondary-button"}
                    color="black"
                    linkTarget={`cases/${caseItem.slug}`}
                    text="Learn More"
                  >
                    <ArrowSVG color="currentColor" />
                  </BaseLink>
                </CaseCard>
              ))}
            </div>
            <div className=" hidden sm:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
