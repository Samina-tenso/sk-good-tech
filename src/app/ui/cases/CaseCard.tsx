"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { itemVariant } from "../../utils/index";

type CaseCardProps = {
  title: string;
  abstract?: string;
  image?: string;
  linkTarget: string;
  children?: React.ReactNode; 
};

export const CaseCard = ({ title, abstract, image, linkTarget, children }: CaseCardProps) => {
  return (
    <motion.div
      variants={itemVariant}
      initial="hidden"
      animate="visible"
      
      whileHover={{ scale: 1.02 }}
      className="relative group flex flex-col gap-[8vh] w-full h-[24rem] lg:max-w-[20rem] lg:min-h-[32rem] p-8 rounded-sm text-stone-50 hover:cursor-pointer"
    >
      <div className="absolute inset-0 rounded-sm z-0 bg-gradient-to-b from-zinc-200 via-teal-700 via-40% to-zinc-800 to-70% filter transition-[filter] duration-200 group-hover:brightness-120" />
      <div className="flex flex-col justify-between h-full gap-[4vh] z-10">
        <h3 className="text-ingress font-family-primary leading-[1.2]">
          {title}
        </h3>
        <p className="text-base font-family-secondary">{abstract}</p>
      </div>

      {children}
    </motion.div>
  );
};
