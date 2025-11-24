import React from "react";
import ingress from "../content/ingress.json";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { sectionVariant } from "@/app/utils/globalAnimations";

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
        className=" z-0 px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y  flex justify-start flex-col space-y-6 text-left relative"
      >
        <h2 className="text-base ">About</h2>
        {paragraphList.map((p, index) => (
          <motion.p
            key={index}
            className=" text-ingress font-secondary md:max-w-[60vw]"
          >
            {p.paragraph}
          </motion.p>
        ))}
      </motion.section>
    </AnimatePresence>
  );
};
export default Ingress;
