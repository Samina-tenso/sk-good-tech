"use client";

import React from "react";
import hero from "../content/hero.json";
import buttons from "../content/buttons.json";
import Background from "../ui/assets/Background";
import { sectionVariant } from "../utils/index";
import { AnimatePresence, motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "../ui/buttons/index";

const Hero = () => {
  const buttonText = buttons.buttons;
  const heroContent = hero.hero;
  return (
    <section
      id="hero"
      className="@container overflow-hidden flex flex-col  justify-center relative h-[80vh] md:h-[100vh] z-0 bg-black text-stone-50  bg-center px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
    >
      <AnimatePresence>
        {heroContent.map((item, index) => (
          <motion.div
            key={index}
            initial={"hidden"}
            animate={"visible"}
            variants={sectionVariant}
            className="@container relative z-10 flex flex-col text-center items-center gap-4 md:gap-8"
          >
            <div className=" ">
              <h1 className="text-primary md:max-w-[80cqw] font-family-primary">
                {item.title}
              </h1>
            </div>
            <div className="pb-4">
              <p className=" md:max-w-[45cqw] font-family-secondary text-ingress font-light">
                {item.subtitle}
              </p>
            </div>
            <div className="flex flex-col items-center md:flex-row gap-4">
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
          </motion.div>
        ))}
      </AnimatePresence>
      <Background
        patternId="hero-bg-tile"
        lineColor={"#ffffff"}
        position="absolute"
      />
      <div className="absolute inset-0 w-[100%] h-[100%] z-0 pointer-events-none bg-linear-to-b from-zinc-900 from-10% via-teal-700 via-40% to-stone-50 to-100%" />
      
    </section>
  );
};

export default Hero;
