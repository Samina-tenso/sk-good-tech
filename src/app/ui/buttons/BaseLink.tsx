import React from "react";
import { motion } from "framer-motion";
import { useIsActive } from "../../Hooks/usesIsActive";
import path from "path";
import { useState, useEffect } from "react";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { link } from "fs";
import { usePathname } from "next/navigation";
const BaseLink = ({
  id,
  children,
  color,
  onClick,
  size,
  text,
  linkTarget,
  props,
  textSize
}: {
  id?: string;
  children?: React.ReactNode;
  color?: string;
  props?: string;
  size?: string;
  onClick?: () => void;
  text: string;
  linkTarget: string
  textSize?: string;
}) => {
  
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  // Listen to hash changes
  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const linkUrl = new URL(linkTarget, "http://localhost"); // parses hash safely
  const hrefPath = linkUrl.pathname;   // "/", "/cases"
  const hrefHash = linkUrl.hash;       // "#home", "#services", "#about"

  const isActive =
    pathname === hrefPath &&
    (hrefHash === "" || hrefHash === hash);

  console.log("pathname:", pathname, "href:", linkTarget, "hash:", hash);
  return (
    <motion.a
      href={linkTarget}
      key={linkTarget}
      id={id}
      onClick={onClick}
      style={{
        backgroundColor: "transparent",
        color: `${isActive? "var(--color-neutral-300)  " :  color}`,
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
      className={`${props}  z-1 inline-flex inline-flex-col gap-4  items-center font-family-secondary hover:cursor-pointer `}
    >
      <p className={`${textSize ? textSize : "text-base"}`}> {text}</p>
      {children}
    </motion.a>
  );
};
export { BaseLink };
