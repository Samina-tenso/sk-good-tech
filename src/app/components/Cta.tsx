import React from "react";
import { PrimaryButton } from "../ui/buttons";
import { CtaText, CtaWrapper } from "../ui/cta/index";
import Background from "../ui/assets/Background";

const Cta = () => {
  return (
    <section
      id="cta"
      className="relative bg-main-light w-full flex items-center flex-col gap-[8vh]   px-section-x-mobile md:px-section-x py-section-y-mobile md:py-[20vh]"
    >
      <CtaWrapper>
        <CtaText />
        
      </CtaWrapper>
    </section>
  );
};

export default Cta;
