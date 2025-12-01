import React from "react";
type BackgroundWrapperProps = {
  id: string;
  children: React.ReactNode;
  bgColor: string;
};

const BackgroundWrapper = ({
  id,
  children,
  bgColor,
}: BackgroundWrapperProps) => {
  return (
    <div
      id={id}
      className={`sticky top-0 left-0 w-full h-full bg-${bgColor} -z-10 pointer-events-none overflow-hidden`}
    >
      {children}
    </div>
  );
};
export default BackgroundWrapper;
