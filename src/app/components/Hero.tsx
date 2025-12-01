"use client";

import React from "react";
import hero from "../content/hero.json";
import buttons from "../content/buttons.json";
import Background from "../ui/assets/Background";
import { sectionVariant } from "../utils/index";
import { AnimatePresence, motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "../ui/buttons/index";
import { ArrowSVG, BackgroundWrapper } from "../ui/assets";
import { BaseLink } from "../ui/buttons/BaseLink";

const Hero = () => {
  const buttonText = buttons.buttons;
  const heroContent = hero.hero;
  return (
    <section
      id="hero"
      className="@container relative overflow-hidden flex flex-col  justify-center relative w-full h-[100vh] z-0 bg-black text-stone-50  bg-center px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
    >
      <AnimatePresence>
        {heroContent.map((item, index) => (
          <motion.div
            key={index}
            initial={"hidden"}
            animate={"visible"}
            variants={sectionVariant}
            className="@container relative z-10 flex flex-col text-center items-center mt-[6.3rem] gap-8 md:gap-8"
          >
            <div className="text-primary md:max-w-[80cqw] font-family-primary">
              <h1>
                {item.title}
              </h1>
            </div>
            <div className="md:max-w-[45cqw] font-family-secondary text-ingress font-light text-neutral-300">
              <p>
                {item.subtitle}
              </p>
            </div>
         
            <div className="flex flex-col items-center md:flex-row gap-8 w-full justify-center mt-4">
              <PrimaryButton
                id="hero-button"
                text={buttonText.primary}
                bgColor={"var(--color-main-light)"}
                color={"black"}
              />
              <SecondaryButton
                id="hero-button-secondary"
                text={buttonText.secondary}
                bgColor={"var(--color-main-light)"}
                color={"var(--color-main-light)"}
                linkTarget="/#services"
              />
              
            </div>
            <div className=" mt-8 self-end">
              <BaseLink
                id="hero-button-secondary-scroll"
                text="Scroll down"
                color={"var(--color-main-light)"}
                linkTarget="/#services"
                props=" text-detail"
              >
                <ArrowSVG color="currentColor" direction="rotate-135" />
              </BaseLink>

              </div>
          </motion.div>
          
        ))}
      </AnimatePresence>
      <Background
      patternsize={2}
        patternId="hero-bg-tile"
        lineColor={"#ffffff"}
        position="absolute"
      />
      {/* <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none bg-linear-to-b from-zinc-900 from-30% via-teal-700 via-60% to-stone-50 to-100%" /> */}
    
    </section>
  );
};

export default Hero;
