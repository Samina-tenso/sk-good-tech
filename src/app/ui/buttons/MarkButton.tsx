import React from "react";
import { motion } from "framer-motion";
const MarkButton = ({
  props,
  children,
  linkTarget,
  name,
  width,
}: {
  width?: number;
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
      style={{ width: `${width}px` }}
      className={`hover:cursor-pointer  h-auto items-center ${props} `}
      onClick={() => (window.location.href = linkTarget)}
    >
      {children}
    </motion.button>
  );
};

export { MarkButton };
