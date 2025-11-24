import { LogoText } from "@/app/ui/assets/logos";
import React from "react";
import { PrimaryButton, BaseLink, MarkButton } from "../../ui/buttons";
import buttons from "../../content/buttons.json";
import { motion } from "framer-motion";
import useNavScroll from "../../Hooks/navScroll";
import { navBgVariants, navLinkVariants, NavLinks } from "./index";

const Nav = () => {
  const { clear } = useNavScroll();
  const buttonText = buttons.buttons;

  return (
    <nav>
      <motion.main
        id="nav-desktop"
        variants={navBgVariants}
        animate={clear ? "clear" : "colored"}
        className={` hidden md:flex fixed  justify-between p-4 top-0  z-50 h-[4rem] w-full `}
      >
        <motion.div
          variants={navLinkVariants}
          animate={clear ? "clear" : "colored"}
          id="text-logo"
          className=" flex items-center"
        >
          <MarkButton
            name="logo-button press to go to top"
            props=""
            id="mark-desktop"
            linkTarget="/"
            width={185}
          >
            <LogoText />
          </MarkButton>
        </motion.div>

        {/* Navigation Menu */}

        <motion.ul
          variants={navLinkVariants}
          animate={clear ? "clear" : "colored"}
          className="flex z-0 justify-center items-center space-x-4 "
        >
          {NavLinks.map((link) => (
            <li key={link.key}>
              <BaseLink
                color={"#ffffff"}
                text={link.name}
                linkTarget={link.href}
                props="px-4 text-base"
              />
            </li>
          ))}
        </motion.ul>
        <PrimaryButton
          id="contact-button-desktop"
          text={buttonText.primary}
          status={clear}
          bgColor={"var(--color-stone-50)"}
          color={"#000000"}
        />
      </motion.main>
    </nav>
  );
};

export default Nav;
