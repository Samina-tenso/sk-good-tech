import React from "react";
import { PrimaryButton } from "../ui/buttons";
import { CtaText, CtaWrapper } from "../ui/cta/index";
import Background from "../ui/assets/Background";

const Cta = () => {
  return (
    <section
      id="cta"
      className="relative h-fit w-full flex items-center justify-center flex-col gap-[8vh] bg-gradient-to-t from-main-light from-70% to-teal-dark to-100% px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <CtaWrapper>
        <CtaText />
        <PrimaryButton
          id="primary-button-cta"
          text={"Get in Touch"}
          bgColor={"var(--color-main-dark)"}
          color={"var(--color-main-light)"}
        />
      </CtaWrapper>
      
    </section>
  );
};

export default Cta;
