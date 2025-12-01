import React from "react";

const CtaWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col gap-[8vh] items-center justify-center z-10">
      {children}
    </div>
  );
};

export default CtaWrapper;
