"use client";
import React from "react";
import { motion } from "framer-motion";
import { cardArrowVariant } from "../../utils/index";
type ArrowProps = {
  color: string;
  direction?: string;
};
const ArrowSVG = ({ color, direction }: ArrowProps) => (
  <motion.div
    variants={cardArrowVariant}
    id="arrow-wrapper"
    className={`h-[20px] w-[20px] ${direction}`}
  >
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2 28L28 2M28 2L2 2M28 2V28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </motion.div>
);
export default ArrowSVG;
