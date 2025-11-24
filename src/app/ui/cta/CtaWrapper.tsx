import React from "react";

const CtaWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex-1 gap-2 flex-col md:flex-row md:space-x-24 items-start  py-8 px-4 md:px-0 ">
      {children}
    </div>
  );
};

export default CtaWrapper;
