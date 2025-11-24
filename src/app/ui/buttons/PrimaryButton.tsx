import React from "react";
import { motion } from "framer-motion";

const PrimaryButton = ({
  bgColor,
  text,
  status,
  color,
}: {
  id?: string;
  status?: boolean;
  bgColor: string;
  color: string;
  text: string;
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
      className="w-fit  flex-wrap-none rounded-full  text-base py-1 px-4 hover:cursor-pointer top-0 right-0 "
      whileHover={{
        backgroundColor: "var(--color-teal)",
        color: "var(--color-stone-50)",
      }}
      whileTap={{
        backgroundColor: "var(--color-teal-dark)",
      }}
    >
      {text}
    </motion.button>
  );
};

export default PrimaryButton;
