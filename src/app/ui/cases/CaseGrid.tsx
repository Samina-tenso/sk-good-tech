import React from "react";
import { CaseDataProps } from "../../types/index";

type CaseGridProps = {
  children?: React.ReactNode | React.ReactNode[];
  cases: CaseDataProps[];
  props?: string;
  id?: string;
  bgColor?: string;
};

const CaseGrid = ({ bgColor, id, cases, children, props}: CaseGridProps) => {
    return (
              <div id={id} className={`${props} ${bgColor} relative grid grid-cols-1 justify-items-center gap-[4vh] sm:grid-cols-2 xl:grid-cols-3  w-full`}>
              {children}
              </div>
    );
  }; 
  export default CaseGrid;