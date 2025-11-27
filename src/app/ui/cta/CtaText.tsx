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
        className="flex flex-col leading-none  gap-4 md:gap-8  text-start w-full"
      >
        <h4 className="text-secondary font-family-primary ">
          Let's discuss solutions for your business needs.
        </h4>
        <p className=" text-base font-light font-family-secondary">
          Schedule a free consultation with us to explore how we can help you
          build smarter solutions together.
        </p>
      </motion.div>
    </AnimatePresence>
  );
};

export default CtaText;
