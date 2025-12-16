"use client";
import React from "react";
import { motion, useInView } from "framer-motion";
type BackgroundProps = {
  lineColor: string;
  position: string;
  patternId: string;
  patternsize: number;
};

const Background = ({
  patternId,
  lineColor,
  position,
  patternsize,
}: BackgroundProps) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref);
  const lines = Array.from({ length: 100 });
  return (
    <div
      ref={ref}
      id={patternId}
      className={` ${position} inset-0 w-full h-full pointer-events-none bg-center z-0`}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        strokeWidth="0.15"
        shapeRendering="crispEdges"
      >
        {/* Horizontal lines */}
        {lines.map((_, i) => (
          <motion.path
            key={`h-${i}`}
            d={`M0 ${i * patternsize} H600 `}
            stroke={lineColor}
            initial={{ opacity: 0.1 }}
           
            animate={
              isInView
                ? {
                    opacity: [0.35, 0.3, 0.25, 0.3, 0.35],
                  }
                : { opacity: 0.1 }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "mirror",
              delay: i * 0.12, // stagger shimmer sweep
            }}
          />
        ))}

        {/* Vertical lines */}
        {lines.map((_, i) => (
          <motion.path
            key={`v-${i}`}
            d={`M${i * patternsize} 0 V600`}
            stroke={lineColor}
            initial={{ opacity: 0.1 }}
            animate={
              isInView
                ? {
                    opacity: [0.35, 0.3, 0.25, 0.3, 0.35],
                  }
                : { opacity: 0.1 }
            }
            transition={{
              duration: 4.5,
              repeat: Infinity,
              repeatType: "mirror",
              delay: i * 0.14, // slightly different stagger for verticals
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default Background;
