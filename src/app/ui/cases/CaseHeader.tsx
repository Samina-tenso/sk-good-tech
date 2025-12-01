import React from "react";
import { ClientDetailsProps } from "@/app/types";

const ClientDetails: React.FC<ClientDetailsProps> = ({ name, description }) => {
  return (
    <header id="case-header" className="flex flex-col gap-[4vh]">
      <h1 className="text-primary font-family-primary">{name}</h1>
      <p className="text-ingress font-family-secondary">{description}</p>
    </header>
  );
};

export default ClientDetails;
