import React from "react";
import { motion } from "framer-motion";

const PrimaryButton = ({
  bgColor,
  text,
  status,
  color,
  props,
}: {
  id?: string;
  status?: boolean;
  bgColor: string;
  color: string;
  text: string;
  props?: string;
}) => {
  return (
    <motion.button
      id="primary-button"
      key="primary button"
      onClick={() => (window.location.href = "mailto:sathvik@skgood.tech")}
      style={{
        backgroundColor: status ? "rgb(0, 0, 0, 0.33)" : bgColor,
        color: status ? "var(--color-stone-50)" : color,
        backdropFilter: status ? "blur(20px)" : "none",
      }}
      className={`${props} flex w-fit h-auto flex-nowrap rounded-full text-base font-family-secondary py-2 px-4 hover:cursor-pointer  `}
      whileHover={{
        backgroundColor: "var(--color-teal)",
        color: "var(--color-stone-50)",
      }}
      whileTap={{
        backgroundColor: "var(--color-teal-dark)",
        color: "var(--color-stone-50)",
      }}
    >
      {text}
    </motion.button>
  );
};

export default PrimaryButton;
