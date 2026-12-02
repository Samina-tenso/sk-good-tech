const navLinkVariants = {
  clear: { y: -100, opacity: 0, transition: { duration: 0.3 } },
  colored: { y: 0, opacity: 1, transition: { duration: 0.3 } },
};

const NavLinks = [
  { name: "Home", href: "/#home", key: "Home" },
  { name: "Services", href: "/#services", key: "Services" },
  { name: "About", href: "/#about", key: "About" },
  { name: "Cases", href: "/cases", key: "Cases" },
  { name: "Mjuk", href: "/mjuk", key: "Mjuk" },
];
const navBgVariants = {
  clear: {
    backgroundColor: "transparent",
    transition: { duration: 0.3 },
  },
  colored: {
    backgroundColor: "rgba(0, 0, 0, 0.33)",
    backdropFilter: "blur(20px)",
    transition: { duration: 0.3 },
  },
};
export { navLinkVariants, navBgVariants, NavLinks };
