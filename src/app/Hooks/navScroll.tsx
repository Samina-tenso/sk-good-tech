"use client";

import React from "react";
import { useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

function useNavScroll() {
  const [clear, setClear] = useState<boolean>(false);
  const [prevScroll, setPrevScroll] = useState<number>(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    updateScroll(latest, prevScroll);
    setPrevScroll(latest);
  });

  function updateScroll(latest: number, prev: number): void {
    if (latest > prev) {
      setClear(true);
    } else if (latest > 100 && latest < prev) {
      setClear(false);
    } else if (latest <= 100) {
      setClear(false);
    }
  }

  return { clear, setClear };
}
export default useNavScroll;
