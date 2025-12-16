const sectionVariant = {
  hidden: {
    opacity: 0,
    y: 50,
    transition: { duration: 1 },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const iconVariants = {
  initial: {
    color: "var(--color-stone-50)",
  },
  tap: {
    color: "var(--color-teal-dark)",
  },
  hover: {
    color: "var(--color-teal)",
  },
};
export { sectionVariant, itemVariant, iconVariants };
