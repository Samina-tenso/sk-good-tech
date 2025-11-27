import React from "react";
import { motion } from "framer-motion";
import { useIsActive } from "../../Hooks/usesIsActive";
const BaseLink = ({
  children,
  color,
  onClick,
  size,
  text,
  linkTarget,
  props,

}: {
  children?: React.ReactNode;
  color?: string;

  props?: string;
  size?: string;
  onClick?: () => void;
  text: string;
  linkTarget: string;
}) => {
  const isActive = useIsActive(linkTarget);
console.log("isActive in BaseLink:", isActive);
  return (
    <motion.a
      href={linkTarget}
      key={linkTarget}
      onClick={onClick}
      style={{
        backgroundColor: "transparent",
        color: `${isActive ? "var(--color-indigo-500)" :  color}`,
        fontSize: `var(--text-${size})`,
      }}
      initial="rest"
      whileHover="hover"
      whileTap={{ color: "var(--color-teal-dark)" }}
      variants={{
        rest: {},
        hover: { color: "var(--color-teal)" },
      }}
      transition={{
        ease: "easeIn",
        duration: 0.15,
      }}
      className={`${props}  z-1 inline-flex inline-flex-col gap-4 items-end hover:cursor-pointer `}
    >
      <p> {text}</p>
      {children}
    </motion.a>
  );
};
export { BaseLink };
