"use client";

import React from "react";
import hero from "../content/hero.json";
import buttons from "../content/buttons.json";
import Background from "../ui/assets/Background";
import { sectionVariant } from "../utils/index";
import { AnimatePresence, motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "../ui/buttons/index";
import { ArrowSVG } from "../ui/assets";
import { BaseLink } from "../ui/buttons/BaseLink";
import  BackgroundGrid  from "../ui/assets/BackgroundGrid";

const Hero = () => {
  const buttonText = buttons.buttons;
  const heroContent = hero.hero;
  return (
    <section
      id="hero"
      className="@container relative overflow-hidden flex flex-col  justify-center relative w-full h-[100vh] z-0 bg-main-dark text-stone-50  bg-center px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
    >
      <AnimatePresence>
      {heroContent.map((item, index) => (
        <motion.div
        key={index}
        initial={"hidden"}
        animate={"visible"}
        variants={sectionVariant}
        className="@container relative z-10 flex flex-col text-center items-center gap-8"
        >
        <div className="text-primary md:max-w-[80cqw] font-family-primary">
          <h1>{item.title}</h1>
        </div>
        <div className=" md:max-w-[50cqw] font-family-secondary text-base font-light ">
          <p>{item.subtitle}</p>
        </div>

        <div className="flex flex-col items-center md:flex-row gap-8 w-full justify-center mt-4">
          <PrimaryButton
          id="hero-button"
          text={buttonText.primary}
          bgColor={"var(--color-main-light)"}
          color={"var(--color-main-dark)"}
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
      <BackgroundGrid />
      {/* <Background
      patternsize={10}
      patternId="hero-bg-tile"
      lineColor={"#ffffff"}
      position="absolute"
      /> */}
      <div
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        background:
        "radial-gradient(ellipse at center, var(--color-teal-900) 20%, transparent 100%)",
      }}
      />
    </section>
  );
};

export default Hero;
