import React from "react";
import { motion } from "framer-motion";
const MarkButton = ({
  props,
  children,
  linkTarget,
  name,
}: {
  props?: string;
  children?: React.ReactNode;
  name?: string;
  linkTarget: string;
  id?: string;
}) => {
  return (
    <motion.button
      name={name}
      id="mark"
      aria-label={name}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      animate="initial"
      className={`hover:cursor-pointer flex flex-row ${props} h-[24px] w-fit justify-center items-center gap-2 text-main-light `}
      onClick={() => (window.location.href = linkTarget)}
    >
      {children}
    </motion.button>
  );
};

export { MarkButton };
