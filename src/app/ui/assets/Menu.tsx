import React from "react";
import { motion } from "framer-motion";

const lineVariants = {
  visible: {
    opacity: 1,
    path: 1,
    pathLength: 1,
    transition: {
      duration: 0.5,
    },
  },
  hidden: {
    opacity: 0,
    pathLength: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const strokeThickness = 6;
const MenuButton = ({
  lineColor,
  open,
  setState,
}: {
  lineColor: string;
  open: boolean;
  setState: (open: boolean) => void;
}) => {
  return (
    <motion.button
      className={`${open ? "hidden" : "block"} ml-auto w-[25px] h-[25px] top-0 ml-auto   `}
      onClick={() => setState(!open)}
      aria-label="Open menu button"
      whileHover={{ color: "var(--color-teal)" }}
      initial={{ color: lineColor }}
    >
      <motion.svg
        initial="visible"
        animate={open ? "hidden" : "visible"}
        fill="currentColor"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.line
          variants={lineVariants}
          y1={6}
          x2={100}
          y2={6}
          stroke="currentColor"
          strokeWidth={strokeThickness}
          custom={1}
          strokeLinecap="round"
        />
        <motion.line
          variants={lineVariants}
          y1={50}
          x2={100}
          y2={50}
          stroke="currentColor"
          strokeWidth={strokeThickness}
          custom={1.5}
          strokeLinecap="round"
        />
        <motion.line
          variants={lineVariants}
          y1={94}
          x2={100}
          y2={94}
          stroke="currentColor"
          strokeWidth={strokeThickness}
          custom={2}
          strokeLinecap="round"
        />
      </motion.svg>
    </motion.button>
  );
};

const MenuCloseButton = ({
  lineColor,
  open,
  setState,
}: {
  lineColor: string;
  open: boolean;
  setState: (open: boolean) => void;
}) => {
  return (
    <motion.button
      className={` ${open ? "block" : "hidden"} ml-auto w-[30px] h-[30px]  top-0 right-0 `}
      onClick={() => setState(!open)}
      aria-label="Close menu button"
      whileHover={{ color: "var(--color-teal)" }}
      initial={{ color: lineColor }}
    >
      <motion.svg
        initial="hidden"
        animate={open ? "visible" : "hidden"}
        fill="currentColor"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.line
          variants={lineVariants}
          y1={0}
          x2={100}
          y2={100}
          stroke="currentColor"
          strokeWidth={strokeThickness}
          custom={1}
          strokeLinecap="round"
        />
        <motion.line
          variants={lineVariants}
          y1={100}
          x2={100}
          y2={0}
          stroke="currentColor"
          strokeWidth={strokeThickness}
          custom={1}
          strokeLinecap="round"
        />
      </motion.svg>
    </motion.button>
  );
};
export { MenuButton, MenuCloseButton };
