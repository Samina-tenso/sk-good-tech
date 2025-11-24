import React from "react";
import { sectionVariant } from "@/app/utils/globalAnimations";
import { motion, AnimatePresence } from "framer-motion";

const CtaText = () => {
  return (
    <AnimatePresence>
      <motion.div
        key="cta-text"
        initial={"hidden"}
        animate={"visible"}
        variants={sectionVariant}
        className="flex flex-col leading-primary gap-1 md:gap-4 leading-primary text-start w-full"
      >
        <h4 className="text-secondary font-primary font-semibold">
          Let's discuss solutions for your business needs.
        </h4>
        <p className=" text-base font-light">
          Schedule a free consultation with us to explore how we can help you
          build smarter solutions together.
        </p>
      </motion.div>
    </AnimatePresence>
  );
};

export default CtaText;
