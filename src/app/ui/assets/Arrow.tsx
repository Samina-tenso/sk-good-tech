"use client";
import React from "react";
import { motion } from "framer-motion";
const ArrowSVG = ({ color }: { color: string }) => (
  <motion.div
    id="arrow-wrapper"
    className="h-[20px] w-[20px]"
    initial="rest"
    variants={{
      rest: { scale: 1 },
      hover: { scale: 1.05 },
    }}
    transition={{ duration: 0.15, ease: "easeInOut" }}
  >
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2 28L28 2M28 2L2 2M28 2V28"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </motion.div>
);
export default ArrowSVG;
