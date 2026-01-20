"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowSVG } from "../assets";
import { iconVariants } from "../../utils/index";
interface CaseLinkProps {
  id: string;
  color: string;
  text: string;
}
export const CaseLink = ({ id, color, text }: CaseLinkProps) => {
  return (
    <motion.div
      variants={iconVariants}
      id={id}
      style={{ color: color }}
      className="z-20 inline-flex inline-flex-col gap-4  items-center font-family-secondary text-detail hover:cursor-pointer"
    >
      {text} <ArrowSVG color={color} />
    </motion.div>
  );
};
