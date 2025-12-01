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
        className="flex flex-col leading-none gap-[4vh]  text-center w-full"
      >
          <p className=" text-ingress font-light font-family-secondary text-neutral-400">
          Schedule a free consultation with us to explore how we can help you
          build smarter solutions together.
        </p>
        <h2 className=" text-primary font-family-primary ">
          Let's discuss solutions for your business needs.
        </h2>
      
      </motion.div>
    </AnimatePresence>
  );
};

export default CtaText;
