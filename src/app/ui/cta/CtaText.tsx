"use client";
import React from "react";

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
        className="flex flex-col leading-none gap-[4vh]  text-center w-full h-fit max-w-3xl"
      >
        <h2 className=" text-primary font-family-primary ">
          Build solutions that work, scale, and deliver measurable value
        </h2>
        <p className=" text-base font-light font-family-secondary text-neutral-500 leading-[1.15] ">
          Looking to build robust data platforms, actionable analytics, or
          scalable software systems?
          <br /> Let's discuss how we can help.
        </p>
      </motion.div>
    </AnimatePresence>
  );
};

export default CtaText;
