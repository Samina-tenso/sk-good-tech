"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
export function useIsActive(activeLink: string): boolean {
  const [isActive, setIsActive] = React.useState<boolean>(false);
  const pathname = usePathname(); // don't default to "", check truthiness instead

  useEffect(() => {
    const checkActive = () => {
      if (typeof window === "undefined") return;

      const hash = window.location.hash; // e.g. "#section"

      // normalize target: split into path and hash parts
      const targetPath = activeLink.split("#")[0] || ""; // e.g. "/about" or "/"
      const targetHash = activeLink.split("#")[1]
        ? `/#${activeLink.split("#")[1]}`
        : ""; // e.g. "#section"

      console.log(
        "Current pathname:",
        pathname,
        "Link target:",
        activeLink,
        "hash:",
        hash
      );

      if (
        // match full path (ignoring hash)
        (pathname && targetPath && pathname.endsWith(targetPath)) ||
        // only check includes when we actually have a meaningful pathname (avoid empty string)
        (pathname &&
          pathname !== "/" &&
          targetPath &&
          targetPath.includes(pathname)) ||
        // exact hash match (#section)
        (targetHash && hash === targetHash)
      ) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    checkActive();
    window.addEventListener("hashchange", checkActive);
    return () => {
      window.removeEventListener("hashchange", checkActive);
    };
  }, [activeLink, pathname]);

  return isActive;
}
