import React from "react";
import { PrimaryButton } from "../ui/buttons";
import { CtaText, CtaWrapper } from "../ui/cta/index";
import Background from "../ui/assets/Background";
import { BackgroundWrapper } from "../ui/assets";

const Cta = () => {
  return (
    <section
      id="cta"
      className="relative h-[100vh] w-full flex items-center justify-center flex-col gap-[8vh] px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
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
        <div className=" absolute inset-0 z-0 pointer-events-none ">
        <Background
        patternsize={2}
          patternId="cta-bg-tile"
          lineColor={"var(--color-zinc-300)"}
          position="relative"
        />
      </div> 
    </section>
  );
};

export default Cta;
