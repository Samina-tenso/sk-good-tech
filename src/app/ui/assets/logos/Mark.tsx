import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
const Mark = () => {
  return (
    <div>
      <img
        width={40}
        height={25}
        src="/mark.svg"
        alt="Mark"
        className="h-12 "
      />
    </div>
  );
};

const MarkColor = () => {
  return (
    <div>
      <Image
        width={40}
        height={25}
        src="/mark_color.svg"
        alt="Mark"
        className="h-12 "
      />
    </div>
  );
};
const MarkWhite = () => {
  return (
    <div>
      <Image
        width={40}
        height={25}
        src="/mark_white.svg"
        alt="Mark"
        className="h-12"
      />
    </div>
  );
};
const MarkSVG = ({ color }: { color: string }) => {
  return (
    <motion.svg
      id="marksvg"
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      initial={{
        color: color ? color : "var(--color-stone-50)",
      }}
      whileTap={{
        color: "var(--color-teal-dark)",
      }}
      whileHover={{
        color: "var(--color-teal)",
      }}
      className="w-full h-full inline-block"
      viewBox="0 0 380 380" // ✅ Double the viewBox for higher resolution
      style={{
        shapeRendering: "geometricPrecision",
        imageRendering: "crisp-edges",
        // ✅ Ensure no background color
      }}
    >
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4,180v-70c0-12.12,2.04-24,6.04-35.32,4.6-13.08,11.68-24.96,20.96-35.32,2.6-2.92,5.44-5.72,8.36-8.36,10.36-9.28,22.28-16.32,35.32-20.96,11.32-4,23.2-6.04,35.32-6.04h70v176H4Z"
      />
      <motion.path
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        whileHover={{
          fill: "var(--color-teal)",
          stroke: "var(--color-teal)",
        }}
        d="M178,6v172H6v-68c0-11.88,2-23.56,5.92-34.68,4.52-12.8,11.44-24.48,20.56-34.68,2.56-2.88,5.32-5.6,8.2-8.2,10.2-9.12,21.84-16.04,34.68-20.56,11.12-3.92,22.76-5.92,34.68-5.92h68M182,2h-72c-12.6,0-24.72,2.16-36,6.16-13.4,4.76-25.6,12.04-36,21.36-3,2.68-5.84,5.52-8.48,8.48-9.28,10.4-16.6,22.56-21.36,36-4,11.28-6.16,23.4-6.16,36v72h180V2h0Z"
      />

      {/* ✅ Bottom-left quadrant - all coordinates x2 */}
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4,378v-176h70c12.12,0,24,2.04,35.32,6.04,13,4.6,24.8,11.56,35.16,20.8,1.36,2.08,2.68,3.28,3.92,3.64,1.6,1.56,3.16,3.2,4.64,4.84,2.28,2.56,4.4,5.16,6.36,7.84,6.24,8.44,11.12,17.68,14.6,27.52,4,11.32,6.04,23.2,6.04,35.32v70H4Z"
      />
      <motion.path
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        whileHover={{
          fill: "var(--color-teal)",
          stroke: "var(--color-teal)",
        }}
        d="M74,204c11.88,0,23.56,2,34.68,5.92,12.68,4.48,24.2,11.28,34.28,20.24,1.76,2.56,3.24,3.64,4.36,4.12,1.44,1.44,2.84,2.92,4.2,4.4,2.24,2.52,4.32,5.08,6.24,7.68,6.12,8.28,10.92,17.32,14.32,26.96,3.92,11.12,5.92,22.76,5.92,34.68v68H6v-172h68M74,200H2v180h180v-72c0-12.6-2.16-24.72-6.16-36-3.56-10.12-8.6-19.56-14.88-28.04-2.04-2.76-4.2-5.44-6.48-7.96-1.68-1.88-3.4-3.68-5.2-5.44-0.04,0-0.08,0-0.16,0-1.12,0-3.16-3.08-3.16-3.08-10.4-9.32-22.6-16.6-36-21.36-11.24-3.96-23.36-6.16-36-6.16h0Z"
      />

      {/* ✅ Top-right quadrant - all coordinates x2 */}
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M202,180V4h176v70c0,12.12-2.04,24-6.04,35.32-4.6,13.08-11.68,24.96-20.96,35.32-2.6,2.92-5.4,5.72-8.36,8.36-10.36,9.28-22.28,16.36-35.32,20.96-11.32,4-23.2,6.04-35.32,6.04h-70Z"
      />
      <motion.path
        whileHover={{
          fill: "var(--color-teal)",
          stroke: "var(--color-teal)",
        }}
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M376,6v68c0,11.88-2,23.56-5.92,34.68-4.52,12.8-11.44,24.48-20.56,34.68-2.56,2.88-5.32,5.64-8.20,8.20-10.20,9.12-21.84,16.04-34.68,20.56-11.12,3.92-22.76,5.92-34.68,5.92h-68V6h172M380,2h-180v180h72c12.64,0,24.76-2.16,36-6.16,13.40-4.72,25.60-12.04,36-21.36,3.00-2.68,5.84-5.52,8.48-8.48,9.32-10.40,16.60-22.60,21.36-36,3.96-11.28,6.16-23.40,6.16-36V2h0Z"
      />

      {/* ✅ Bottom-right quadrant - all coordinates x2 */}
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M202,378v-176h70c12.12,0,24,2.04,35.32,6.04,13.08,4.6,24.96,11.68,35.32,20.96,2.92,2.6,5.72,5.4,8.32,8.36,9.28,10.36,16.32,22.28,20.96,35.32,4,11.32,6.04,23.2,6.04,35.32v70h-176Z"
      />
      <motion.path
        whileHover={{
          fill: "var(--color-teal)",
          stroke: "var(--color-teal)",
        }}
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M272,204c11.88,0,23.56,2,34.68,5.92,12.84,4.52,24.48,11.44,34.68,20.56,2.88,2.56,5.6,5.32,8.20,8.20,9.12,10.20,16.04,21.84,20.56,34.68,3.92,11.12,5.92,22.76,5.92,34.68v68h-172v-172h68M272,200h-72v180h180v-72c0-12.60-2.16-24.72-6.16-36-4.72-13.44-12.04-25.60-21.36-36-2.68-3.00-5.52-5.84-8.48-8.48-10.40-9.32-22.60-16.60-36-21.36-11.24-3.96-23.36-6.16-36-6.16h0Z"
      />
    </motion.svg>
  );
};
export { Mark, MarkColor, MarkWhite, MarkSVG };
