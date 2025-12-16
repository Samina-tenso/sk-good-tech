import React from "react";
import { CaseContentProps } from "@/app/types";
import List from "../list/List";
import ListItem from "../list/ListItem";
import { SecondaryButton } from "@/app/ui/buttons";
import { ArrowSVG } from "../assets";

const CaseContent: React.FC<CaseContentProps> = ({ title, sections }) => {
  console.log("Case Content Props:", { title, sections });

  return (
    <section
      id="case-content"
      className="flex flex-col relative bg-main-light text-main-dark px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <div className="flex flex-col items-start w-full md:max-w-[100%] lg:max-w-[90%] mb-4 gap-6 md:mb-12 md:flex-row md:justify-between">
        <div className=" md:flex-1 md:justify-end ">
          <SecondaryButton
            linkTarget="/cases"
            color="var(--color-main-dark)"
            text="See all cases"
            bgColor="var(--color-main-light)"
          >
            <ArrowSVG color="currentColor" />
          </SecondaryButton>
        </div>
        <div className="flex-1 justify-center md:flex-2 md:justify-start ">
          <h2 className=" text-secondary font-family-primary font-medium leading-none ">
            {title}
          </h2>
        </div>
      </div>
      <List>
        {sections.map((section, index) => (
          <ListItem
            key={index}
            title={section.title}
            description={section.content}
            subpoints={section.subpoints}
          />
        ))}
      </List>
    </section>
  );
};

export default CaseContent;
