import { motion } from "framer-motion";

const SecondaryButton = ({
  children,
  linkTarget,
  text,
  color,
}: {
  key: number | string;
  children?: React.ReactNode;
  linkTarget: string;
  text: string;
  color: string;
}) => {
  return (
    <motion.button
      whileHover={{
        textUnderlineOffset: "4px",
        transition: { duration: 0.2 },
        color: "var(--color-teal)",
      }}
      whileTap={{ scale: 0.95 }}
      id="secondary-button"
      key="secondary button"
      onClick={() => (window.location.href = linkTarget)}
      className={` ${color} rounded-full text-secondary underline underline-offset-[6px] hover:cursor-pointer `}
    >
      <div className="flex gap-4 h-[24px] ">
        <p>{text}</p>
        {children}
      </div>
    </motion.button>
  );
};
export { SecondaryButton };
