import React from "react";
import hero from "../content/hero.json";
import buttons from "../content/buttons.json";
import Background from "../ui/assets/Background";
import { sectionVariant } from "@/app/utils/globalAnimations";
import { AnimatePresence, motion } from "framer-motion";
import { PrimaryButton } from "../ui/buttons";

const Hero = () => {
  const buttonText = buttons.buttons;
  const heroContent = hero.hero;
  return (
    <section
      id="hero"
      className="@container overflow-hidden flex flex-col  md:justify-start  relative h-[64vh] md:h-[100vh] z-0 bg-black text-stone-50  px-section-x-mobile md:px-section-x bg-center"
    >
      <AnimatePresence>
        {heroContent.map((item, index) => (
          <motion.div
            key={index}
            initial={"hidden"}
            animate={"visible"}
            variants={sectionVariant}
            className="@container relative z-10 flex flex-col  text-center items-center top-[20vh]   space-y-4"
          >
            <div className=" ">
              <h1 className="text-primary md:max-w-[80cqw] font-primary">
                {item.title}
              </h1>
            </div>
            <div className="pb-4">
              <p className="text-ingress font-light  md:max-w-[45cqw] ">
                {item.subtitle}
              </p>
            </div>
            <PrimaryButton
              id="hero-button"
              text={buttonText.primary}
              bgColor={"var(--color-stone-50)"}
              color={"black"}
            />
          </motion.div>
        ))}
      </AnimatePresence>
      <Background
        patternId="hero-bg-tile"
        lineColor={"#ffffff"}
        position="absolute"
      />
      <div
        className={`absolute inset-0 w-[100%] h-[100%] z-1 pointer-events-none bg-radial from-transparent to-[#000000]`}
      />
    </section>
  );
};

export default Hero;
