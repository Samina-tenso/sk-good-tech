import React from "react";

const CtaWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col z-10">
      {children}
    </div>
  );
};

export default CtaWrapper;
