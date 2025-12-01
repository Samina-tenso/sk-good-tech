"use client";
import React from "react";
import { motion } from "framer-motion";

type ArrowProps = {
  color: string;
  direction?: string;
};
const ArrowSVG = ({ color, direction }: ArrowProps) => (
  <div
    id="arrow-wrapper"
    className={`h-[20px] w-[20px] ${direction}`}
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
  </div>
);
export default ArrowSVG;
