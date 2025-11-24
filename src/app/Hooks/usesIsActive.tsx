"use client";
import React, { useEffect } from "react";

export function useIsActive(linkTarget: string): boolean {
  const [isActive, setIsActive] = React.useState<boolean>(false);
  useEffect(() => {
    // This will re-render the component when the hash changes
    const onHashChange = () => {
      // Force update
      const hash = window.location.hash;
      if (
        hash.endsWith(linkTarget) ||
        (hash.includes(linkTarget) && linkTarget !== "/")
      ) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    // set initial state
    onHashChange();

    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [linkTarget]);

  return isActive;
}
