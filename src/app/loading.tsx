"use client";
import React from "react";
import { Mark } from "./ui/assets/logos/Mark";
import { motion, stagger } from "framer-motion";

function Loading() {
  const marksVariants = {
    initial: { opacity: 0, scale: 0.5 },
    loading: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.div initial="initial" animate="loading" variants={marksVariants}>
        <Mark />
      </motion.div>
    </div>
  );
}

export default Loading;
