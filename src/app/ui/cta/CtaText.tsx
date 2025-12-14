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
        <p className=" text-ingress font-light font-family-secondary text-neutral-400">
          Looking to build robust data platforms, actionable analytics, or
          scalable software systems? Let's discuss how we can help.
        </p>
        <h2 className=" text-primary font-family-primary ">
          Build solutions that work, scale, and deliver measurable value.
        </h2>
        <p className=" text-ingress font-light font-family-secondary text-neutral-600">
          Schedule a free consultation with us today.
        </p>
      </motion.div>
    </AnimatePresence>
  );
};

export default CtaText;
