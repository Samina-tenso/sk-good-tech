import { CaseDetailsProps } from "@/app/types";
import React from "react";

const CaseDetails: React.FC<CaseDetailsProps> = ({
  industry,
  year,
  services,
}) => {
  return (
    <section id="case-details" className="text-stone-50  my-2 ">
      <div className=" flex flex-col md:flex-row justify-start items-center">
        <ul className=" w-full flex flex-col gap-[4vw] md:justify-between md:flex-row ">
          <li className="flex flex-col gap-[4vh]">
            <p>Industry</p>
            <p className="text-ingress">{industry}</p>
            <ul className="flex flex-row flex-wrap gap-[4vh]">
              {industry.map((item) => (
                <li key={item} className="text-ingress">
                  {item}
                </li>
              ))}
            </ul>
          </li>
          <li className="flex flex-col gap-[4vh]">
            <p>Year</p>
            <p className="text-ingress">{year}</p>
          </li>
          <li className="flex flex-col gap-[4vh]">
            <p>Services</p>
            <ul className="flex flex-row ">
              {services.map((service) => (
                <li key={service} className="text-ingress ">
                  {service}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default CaseDetails;
