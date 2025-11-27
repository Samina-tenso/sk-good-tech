import React from "react";
import { PrimaryButton } from "../ui/buttons";
import { CtaText, CtaWrapper } from "../ui/cta/index";
import Background from "../ui/assets/Background";

const Cta = () => {
  return (
    <section
      id="cta"
      className="relative flex flex-col gap-16 md:flex-row px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <div className="relative flex-1 pointer-events-none bg-center z-0">
        <Background
          patternId="cta-bg-tile"
          lineColor={"var(--color-main-dark)"}
          position="relative"
        />
        <div
          className={`absolute inset-0 w-[100%] h-[100%] z-1 pointer-events-none bg-radial from-transparent to-main-light  `}
        />
      </div>
      <CtaWrapper>
        {/* <CtaMini /> */}
        <div className="flex flex-col gap-6 md:gap-8 items-start">
          <CtaText />
          <PrimaryButton
            id="primary-button-cta"
            text={"Contact Us"}
            bgColor={"var(--color-main-dark)"}
            color={"var(--color-main-light)"}
          />
        </div>
      </CtaWrapper>
    </section>
  );
};

export default Cta;
