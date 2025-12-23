import React from "react";
import { CaseBackgroundProps } from "@/app/types";
import CaseDetails from "./CaseDetails";
import ClientDetails from "./CaseHeader";

const CaseBackground: React.FC<CaseBackgroundProps> = ({
  caseDetails: { industry, year, services },
  clientDetails,
}) => {

  return (
    <section
      id="case-background"
      className="   h-fit  w-full mt-[8vh] gap-[8vh] md:gap-[16vh] flex flex-col justify-between text-stone-50 px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <ClientDetails
        name={clientDetails.name}
        description={clientDetails.description}
      />
      <CaseDetails industry={industry} year={year} services={services} />
    </section>
  );
};

export default CaseBackground;
