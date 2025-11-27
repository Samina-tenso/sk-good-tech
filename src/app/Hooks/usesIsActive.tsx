"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

export function useIsActive(linkTarget:string): boolean {
  const [isActive, setIsActive] = React.useState<boolean>(false);
  const pathname = usePathname() || "";

  useEffect(() => {
    const checkActive = () => {
      if (typeof window === "undefined") return;
      const hash = window.location.hash || "";
      const hashNoHash = hash.replace(/^#/, "");
      const targetNoHash = linkTarget.replace(/^#/, "");
      console.log("Current pathname:", pathname, "Link target:", linkTarget, "hash:", hash);

      if (
        (pathname && pathname.endsWith(linkTarget)) ||
        (linkTarget.includes(pathname) && pathname !== "/") ||
        hashNoHash === targetNoHash
      ) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    // ✅ Check on every pathname change
    checkActive();

    // ✅ Also listen for hash changes
    window.addEventListener("hashchange", checkActive);

    return () => {
      window.removeEventListener("hashchange", checkActive);
    };
  }, [ linkTarget, pathname]); // ✅ React to pathname changes

  return isActive;
}