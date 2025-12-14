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
};

export const CaseCard = ({ title, abstract, image, linkTarget }: CaseCardProps) => {
  return (
    <Link href={linkTarget} className="block">
      <motion.div
        variants={itemVariant}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.02 }}
        className="relative group flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-sm p-6 text-stone-50 hover:cursor-pointer md:p-8 aspect-[26/32]"
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="absolute inset-0 z-0 object-cover"
          />
        ) : null}
        <div className="absolute inset-0 rounded-sm z-10 bg-gradient-to-b from-zinc-200/40 via-teal-700/70 via-40% to-zinc-800/90 to-70% filter transition-[filter] duration-200 group-hover:brightness-120" />
        <div className="z-20 flex flex-col gap-4 md:gap-6">
          <h3 className="text-secondary font-family-primary leading-[1.2] break-words">
            {title}
          </h3>
          <p className="text-base font-family-secondary break-words">{abstract}</p>
        </div>
      </motion.div>
    </Link>
  );
};
