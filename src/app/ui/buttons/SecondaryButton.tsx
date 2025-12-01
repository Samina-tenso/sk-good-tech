import { motion } from "framer-motion";

const SecondaryButton = ({
  id,
  children,
  linkTarget,
  text,
  color,
  bgColor,
  
}: {
  id?: string;
  children?: React.ReactNode;
  linkTarget: string;
  text: string;
  color: string;
  bgColor: string;

}) => {
  return (
    <motion.button
      whileHover={{
        color: `${color}`,
        backgroundColor: "var(--color-hover-light)",
        border: `1px solid ${color}`,
    
      }}
      whileTap={{
        color: "var(--color-main-light)",
        backgroundColor: "var(--color-teal-dark)",
        border: `1px solid var(--color-teal-dark)`,
      }}
      id={id}
      key="secondary button"
      onClick={() => (window.location.href = linkTarget)}
      className={` text-${color} w-fit h-fit px-4 py-2 rounded-full text-base border-1 border-${bgColor}/20 hover:cursor-pointer bg-${bgColor}/10 backdrop-blur-[1px]`}
    >
      <div className={`flex flex-row gap-4 items-center`}>
        <p className="flex-none">{text}</p>
        {children}
      </div>
    </motion.button>
  );
};
export { SecondaryButton };
