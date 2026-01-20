import { LogoText, MarkSVG, TextSVG } from "@/app/ui/assets/logos";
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
        className={` hidden md:flex fixed  justify-between items-center text-detail top-0  z-50 h-fit w-full p-4 font-family-secondary  `}
      >
        <motion.div
          variants={navLinkVariants}
          animate={clear ? "clear" : "colored"}
          id="text-logo"
        >
          <MarkButton
            name="logo-button press to go to top"
            props=""
            id="mark-desktop"
            linkTarget="/"
          >
            <MarkSVG />
            <TextSVG />
          </MarkButton>
        </motion.div>

        {/* Navigation Menu */}

        <motion.ul
          variants={navLinkVariants}
          animate={clear ? "clear" : "colored"}
          className="flex z-0 justify-center items-center gap-8 font-family-secondary"
        >
          {NavLinks.map((link) => (
            <li key={link.key}>
              <BaseLink
                color={"var(--color-main-light)"}
                text={link.name}
                linkTarget={link.href}
                props="px-4"
                textSize="text-detail"
              />
            </li>
          ))}
        </motion.ul>
        <PrimaryButton
          id="contact-button-desktop"
          text={buttonText.primary}
          status={clear}
          bgColor={"var(--color-main-light)"}
          color={"var(--color-main-dark)"}
          props="top-0 right-0 "
        />
      </motion.main>
    </nav>
  );
};

export default Nav;
