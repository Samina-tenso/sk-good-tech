"use client";
import { motion } from "framer-motion";
import React from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import breakToParagraphs from "@/app/utils/breakToParagraphs";
import renderSubPoints from "@/app/utils/renderSubPoints";
type ListItemProps = {
  children?: React.ReactNode;
  title: string;
  description: string;
  subpoints?: string[];
};
const listVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    transition: { duration: 1 },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
    },
  },
};
const ListItem = ({
  children,
  title,
  description,
  subpoints,
}: ListItemProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.li
      ref={ref}
      // whileHover={{
      //   x: 5,
      //   transition: { duration: 0.3 },
      //   pathLength: 1.2,
      // }}
      initial={"hidden"}
      animate={isInView ? "visible" : "hidden"}
      variants={listVariants}
      className="@container flex flex-col gap-[4vw] py-[4vh] md:py-[8vh] text-start items-start md:flex-row justify-between font-family-secondary border-b border-zinc-200 last:border-none"
    >
      <motion.h3 className="text-tertiary flex-1 leading-[1.25]">
        {title}
      </motion.h3>
      <div className="md:flex-2 flex flex-col text-base font-light text-neutral-500 ">
        <div className="">{breakToParagraphs(description)}</div>
        {subpoints && subpoints.length > 0 && (
          <div className="mt-4">{renderSubPoints(subpoints)}</div>
        )}
      </div>
      {children}
    </motion.li>
  );
};

export default ListItem;
