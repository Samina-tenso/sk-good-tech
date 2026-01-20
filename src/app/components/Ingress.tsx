"use client";

import React from "react";
import ingress from "../content/ingress.json";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { sectionVariant } from "../utils/index";

const Ingress = () => {
  const { main, detail } = ingress.ingress;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <AnimatePresence>
      <motion.section
        ref={ref}
        key={"about"}
        id="about"
        initial={"hidden"}
        animate={isInView ? "visible" : "hidden"}
        variants={sectionVariant}
        className="h-fit flex flex-col gap-[8vh] md:flex-row md:gap-[20vh] font-family-secondary px-section-x-mobile md:px-section-x py-section-y-mobile md:py-[20vh]  "
      >
        <div className="flex-1">
          {" "}
          <h2 className="leading-none text-secondary font-family-primary">
            About
          </h2>
        </div>
        <div className="flex-2 flex flex-col gap-[4vh] ">
          <motion.p
            key={"main-ingress"}
            className=" text-base font-family-secondary text-neutral-500 first:text-main-dark first:text-ingress"
          >
            {main}
          </motion.p>
          <motion.p
            key={"detail-ingress"}
            className=" text-base font-family-secondary text-neutral-800 first:text-main-dark first:text-ingress"
          >
            {detail}
          </motion.p>
        </div>
      </motion.section>
    </AnimatePresence>
  );
};
export default Ingress;
