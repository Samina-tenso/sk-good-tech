import React from "react";
import { ClientDetailsProps } from "@/app/types";

const CaseHeader: React.FC<ClientDetailsProps> = ({ name, description }) => {
  return (
    <header
      id="case-header"
      className="flex flex-col gap-[4vh]  w-full h-fit md:max-w-[50vw] items-start justify-start flex-wrap "
    >
      <h1 className="text-primary font-family-primary">{name}</h1>
      <p className="text-ingress font-family-secondary">{description}</p>
    </header>
  );
};

export default CaseHeader;
