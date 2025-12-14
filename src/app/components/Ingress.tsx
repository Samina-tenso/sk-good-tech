"use client";

import React from "react";
import ingress from "../content/ingress.json";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { sectionVariant } from "../utils/index";

const Ingress = () => {
  const paragraphList = ingress.ingress;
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
        className="h-fit flex  flex-col md:flex-row md:justify-between font-family-secondary px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
      >
        <h2 className="text-secondary font-family-primary flex-1  my-[4vh] md:my-none hleading-none">
          About
        </h2>
        <div className="flex-2 flex flex-col gap-[8vh] ">
          {" "}
          {paragraphList.map((p, index) => (
            <motion.p
              key={index}
              className=" text-ingress font-family-secondary "
            >
              {p.paragraph}
            </motion.p>
          ))}
        </div>
      </motion.section>
    </AnimatePresence>
  );
};
export default Ingress;
