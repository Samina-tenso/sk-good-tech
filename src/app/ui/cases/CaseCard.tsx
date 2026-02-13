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

export const CaseCard = ({
  title,
  abstract,
  image,
  linkTarget,
  children,
}: CaseCardProps) => {
  return (
    <Link href={linkTarget} className="block">
      <motion.div
        variants={itemVariant}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        whileTap="tap"
        className="relative group max-w-[320px] w-[100%] h-[400px] rounded-sm flex flex-col p-[clamp(1rem,2vw,1rem)]  gap-8 relative overflow-hidden hover:cursor-pointer text-main-light "
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="absolute inset-0 z-0 object-cover aspect-ratio-card transition-transform duration-700 md:group-hover:scale-110 "
          />
        ) : null}
        <div className="absolute inset-0 rounded-sm z-10 bg-teal-600 group-hover:bg-zinc-900/50 transition-all duration-500 ease-in-out" />
        <h3 className="z-20 text-tertiary font-family-secondary leading-[1.25] break-words">
          {title}
        </h3>
        <p className="z-20 mt-auto text-base font-family-secondary break-words">
          {abstract}
        </p>

        {children}
      </motion.div>
    </Link>
  );
};
