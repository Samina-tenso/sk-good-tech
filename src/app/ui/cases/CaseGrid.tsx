"use client";

import React from "react";
import { CaseDataProps } from "../../types/index";
import { motion } from "framer-motion";
import { sectionVariant } from "../../utils/index";
import { useInView } from "framer-motion";
import { useRef } from "react";

type CaseGridProps = {
  children?: React.ReactNode | React.ReactNode[];
  cases: CaseDataProps[];
  props?: string;
  id?: string;
  bgColor?: string;
};

const CaseGrid = ({ bgColor, id, children, props }: CaseGridProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      variants={sectionVariant}
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      id={id}

      className={`${props} ${bgColor} flex flex-wrap justify-center items-center gap-8 md:gap-12 w-full `}
    >
      {children}
    </motion.div>
  );
};
export default CaseGrid;
