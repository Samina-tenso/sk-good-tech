import { useState } from "react";
import { motion } from "framer-motion";
import { MarkButton, BaseLink, PrimaryButton } from "../../ui/buttons";
import { MenuButton, MenuCloseButton } from "../../ui/assets/Menu";
import { navBgVariants } from "./navConstants";
import { NavLinks } from "./navConstants";
import { navLinkVariants } from "./navConstants";
import useNavScroll from "../../Hooks/navScroll";
import { MarkSVG } from "@/app/ui/assets/logos/index";

const NavMobile = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { clear } = useNavScroll();
  return (
    <motion.nav
      variants={navBgVariants}
      id="nav-mobile "
      animate={clear ? "clear" : "colored"}
      className="block  md:hidden p-8 fixed top-0 z-20 w-full text-secondary font-family-secondary"
    >
      <motion.main
        id="nav-mobile-main"
        variants={navLinkVariants}
        animate={clear ? "clear" : "colored"}
        className="flex items-center top-0 z-30 w-full
      "
      >
        <motion.div id="logo-mobile">
          <MarkButton
            name="logo-button press to go to top"
            id="mark-mobile"
            linkTarget="/"
            width={30}
          >
            <MarkSVG color="var(--color-main-light)" />
          </MarkButton>
        </motion.div>

        <MenuButton
          open={isOpen}
          setState={setIsOpen}
          lineColor="var(--color-main-light)"
        />
        {isOpen && (
          <aside className="fixed  text-main-dark top-0 right-0 p-8 w-full h-screen bg-main-light z-50">
            <MenuCloseButton
              open={isOpen}
              setState={setIsOpen}
              lineColor="var(--color-main-dark)"
            />
            <div className="flex flex-col h-full w-full items-center">
              <ul className="flex flex-col p-4w-full items-center mt-8 gap-4">
                {NavLinks.map((link) => (
                  <li key={link.name} className="">
                    <BaseLink
                      color={"var(--color-main-dark)"}
                      onClick={() => setIsOpen(false)}
                      text={link.name}
                      linkTarget={link.href}
                      textSize="text-secondary"
                    />
                  </li>
                ))}
                <BaseLink
                  onClick={() => setIsOpen(false)}
                  textSize="text-secondary"
                  text={"Contact"}
                  linkTarget="mailto:sathvik@skgood.tech"
                  color={"var(--color-main-dark)"}
                />
              </ul>
            </div>
          </aside>
        )}
      </motion.main>
    </motion.nav>
  );
};
export default NavMobile;
