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

const cardArrowVariant = {
  initial: {
    color: "var(--color-stone-50)",
    x: 0,
    y: 0,
  },
  hover: {
    color: "var(--color-teal)",
    x: 3,
    y: -3,
  },
  tap: {
    color: "var(--color-teal-dark)",
    x: 1,
    y: -1,
  },
};

export { sectionVariant, itemVariant, iconVariants, cardArrowVariant,  };
