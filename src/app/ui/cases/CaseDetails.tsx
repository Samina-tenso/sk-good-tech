import { CaseDetailsProps } from "@/app/types";
import React from "react";

const CaseDetails: React.FC<CaseDetailsProps> = ({
  industry,
  year,
  services,
}) => {
  return (
    <section
      id="case-details"
      className="flex w-full h-full text-stone-50 items-start "
    >
      <div className=" flex flex-col md:flex-row justify-start items-center">
        <ul className=" w-full flex flex-col gap-[6vw] md:justify-between md:flex-row ">
          <li className="flex flex-col gap-[1vh]">
            <p className="text-detail font-bold tracking-wider">Industry</p>
            <p className="text-base">{industry}</p>
          </li>
          <li className="flex flex-col gap-[1vh]">
            <p className="text-detail font-bold tracking-wider">Year</p>
            <p className="text-base">{year}</p>
          </li>
          <li className="flex flex-col gap-[1vh]">
            <p className="text-detail font-bold tracking-wider">Services</p>
            <ul className="flex flex-col flex-wrap gap-[2vh]">
              {services.map((service) => (
                <li key={service} className="text-base ">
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
