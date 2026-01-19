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
        className="h-fit flex flex-col md:flex-row md:justify-between font-family-secondary  my-section-y-mobile px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
      >
        <div className=" flex-1 "/>

        <div className="flex-2 flex flex-col gap-[4vh] ">
          {" "}
          {paragraphList.map((p, index) => (
            <motion.p
              key={index}
              className=" text-base font-family-secondary text-neutral-500 first:text-main-dark first:text-ingress"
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
