import React from "react";
import cases from "../../content/cases.json";
import { CaseCard } from "./CaseCard";
import { BaseLink, SecondaryButton } from "../buttons";
import ArrowSVG from "@/app/ui/assets/Arrow";
const Cases = () => {
  return (
    <section
      id="case-grid"
      className=" px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <div className="flex flex-row mb-8 w-full justify-end">
        <BaseLink
          key={"all-cases-button"}
          color="black"
          linkTarget={`cases`}
          text="View All Cases"
        >
          <ArrowSVG color="currentColor" />
        </BaseLink>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 divide-x-1 divide-zinc-200 ">
        {cases.cases.map((c, index) => (
          <div
            className="column-span-1 flex flex-col w-full h-full border-zinc-200"
            key={index}
          >
            <div className=" h-48 w-full pointer-events-none flex flex-col divide-solid justify-between p-0"></div>
            <CaseCard title={c.title}>
              <BaseLink
                key={"case-secondary-button"}
                color="black"
                linkTarget={`cases/${c.title}`}
                text="Learn More"
              >
                <ArrowSVG color="currentColor" />
              </BaseLink>
            </CaseCard>
            <div className=" h-48 w-full pointer-events-none flex flex-col justify-between p-0"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cases;
