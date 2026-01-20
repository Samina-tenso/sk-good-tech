"use client";
import React from "react";
import { PrimaryButton } from "../buttons";
import { motion, AnimatePresence } from "framer-motion";

const sectionVariant = {
  hidden: {
    opacity: 0,
    y: 50,
    transition: { duration: 1 },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const CtaText = () => {
  return (
    <AnimatePresence>
      <motion.div
        key="cta-text"
        initial={"hidden"}
        animate={"visible"}
        variants={sectionVariant}
        className=" flex flex-col leading-none gap-[4vh]   "
      >
        <h2 className="  text-secondary font-family-primary max-w-[600px] text-teal-800 ">
          Build solutions that work, scale, and deliver measurable value
        </h2>
        <div className=" flex  flex-col gap-[8vh] md:ml-[20vw] ">
        <p className=" text-base font-light font-family-secondary text-neutral-500 max-w-[300px] ">
          Looking to build robust data platforms, actionable analytics, or
          scalable software systems?
          <br /> Let's discuss how we can help.
        </p>
        <PrimaryButton
          id="primary-button-cta"
          text={"Get in Touch"}
          bgColor={"var(--color-main-dark)"}
          color={"var(--color-main-light)"}
        />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CtaText;
