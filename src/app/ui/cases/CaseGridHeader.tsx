import React from "react";


type CaseGridHeaderProps = {
  children: React.ReactNode;
};

const CaseGridHeader = ({ children }: CaseGridHeaderProps) => {
  return (
    <div className="flex flex-col mb-16 w-full leading-none justify-between items-start gap-8 md:flex-row py-8">
      {children}

    </div>
  );
};

export default CaseGridHeader;