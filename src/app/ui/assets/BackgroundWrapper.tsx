import React from "react";
type BackgroundWrapperProps = {
  id: string;
  className?: string;
  bgColor?: string;
};

const BackgroundWrapper = ({
  id,
  className,
  bgColor,
}: BackgroundWrapperProps) => {
  return (
    <div
      id={id}
      className={`sticky top-0 left-0 w-full h-full bg-${bgColor} opacity-50 z-10 pointer-events-none overflow-hidden`}
    />
  );
};
export default BackgroundWrapper;
