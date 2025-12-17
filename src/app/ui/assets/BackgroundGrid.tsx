import { motion,useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";
const colors = [ //teal color palette
    "#E0F2F1",
    "#B2E0D4",
    "#12CFD8C",
    "#4DB6AC",
    "#26A69A",
];

const random = (min:number, max:number) => Math.random() * (max - min) + min;
const squareSize = 48; // px, Tailwind w-12 h-12
const margin = 4;      // px, Tailwind m-1


const GridBlock = ({shouldAnimate}: {shouldAnimate: boolean}) => {
  const initialColor = colors[Math.floor(Math.random() * colors.length)];
  const duration = random(3, 6);
  const delay = random(0, 2);

  const shuffledColors = colors.sort(() => 0.5 - Math.random());

  return (

    <motion.div
      className="w-12 h-12 m-1 rounded-sm pointer-events-none"
      style={{ backgroundColor: initialColor }}
    animate={shouldAnimate? { backgroundColor: shuffledColors } : {} }
      transition={{
        duration,
        repeat: shouldAnimate ? Infinity : 0,
        repeatType: "mirror",
        ease: "easeInOut",
        delay,
      }}
      viewport={{ once:true, amount: 0.5 }}
    />
  );
};

export default function BackgroundGrid({

}: {
 
}) {
    const [numSquares, setNumSquares] = useState(0);
    const gridRef = useRef<HTMLDivElement>(null); // ✅ Internal ref for the grid itself

    const isInView = useInView(gridRef, { once: false, margin: "-30px" });
    const updateSquares = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const columns = Math.ceil(width / (squareSize + margin + margin));
        const rows = Math.ceil(height / (squareSize + margin + margin));
        setNumSquares(columns * rows);
    };

    useEffect(() => {
        updateSquares();
        window.addEventListener("resize", updateSquares);
        return () => window.removeEventListener("resize", updateSquares);
    }, []);

    return (
        <div
        ref={gridRef}
            className="flex flex-wrap w-full h-full absolute top-0 left-0 justify-center items-center pointer-events-none opacity-10"
        >
            {Array.from({ length: numSquares }).map((_, i) => (
                <GridBlock key={i} shouldAnimate={isInView} />
            ))}
        </div>
    );
}