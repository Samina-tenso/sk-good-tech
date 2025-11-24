import React from "react";
import { motion } from "framer-motion";

type CaseCardProps = {
  title: string;
  abstract?: string;
  children?: React.ReactNode;
};

export const CaseCard = ({ title, abstract, children }: CaseCardProps) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b justify-between p-4 border-y-1  border-zinc-200 h-64">
      <div className="flex flex-col gap-4 mt-8 sm:mt-4">
        <h3 className="text-tertiary leading-[1.2]">{title}</h3>
        <p className="text-base">{abstract}</p>
      </div>
      {children}
    </div>
  );
};
