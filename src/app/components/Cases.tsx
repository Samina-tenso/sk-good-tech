import React from "react";
import { CaseDataProps } from "../types/index";
import { CaseGrid, CaseGridHeader } from "../ui/cases/index";
import { CaseCard } from "../ui/cases/index";
import { BaseLink, SecondaryButton } from "../ui/buttons";
import { ArrowSVG } from "../ui/assets/index";

type CasesProps = {
  cases: CaseDataProps[];
};
const Cases = ({ cases }: CasesProps) => {
  return (
    <section
      id="cases-section"
      className=" bg-main-dark w-full px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <CaseGridHeader>
        <h2 className="text-primary font-family-primary mr-auto text-left text-stone-50">
          Intelligent solutions,
          <br /> measurable impact
        </h2>
        <SecondaryButton
          id="all-cases-button"
          key="all-cases-button"
          color="stone-50"
          bgColor="var(--color-stone-50)"
          linkTarget="cases"
          text="View All Cases"
        >
          <ArrowSVG color="currentColor" />
        </SecondaryButton>
      </CaseGridHeader>
      <CaseGrid cases={cases} id="case-section-grid">
        {cases.slice(0, 3).map((c, index) => (
          <CaseCard
            title={c.title}
            abstract={c.abstract}
            image={c.image}
            key={index}
          >
            <BaseLink
              id={`case-${index}-learn-more-button`}
              key={`case-${index}-button`}
              color="var(--color-stone-50)"
              linkTarget={`cases/${c.slug}`}
              text="Learn More"
            >
              <ArrowSVG color="currentColor" />
            </BaseLink>
          </CaseCard>
        ))}
      </CaseGrid>
    </section>
  );
};

export default Cases;
