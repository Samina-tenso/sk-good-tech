import { useState } from "react";
import { motion } from "framer-motion";
import { MarkButton, BaseLink } from "../../ui/buttons";
import { MenuButton, MenuCloseButton } from "../../ui/assets/Menu";
import { navBgVariants } from "./navConstants";
import { NavLinks } from "./navConstants";

const NavMobile = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <motion.nav
      variants={navBgVariants}
      id="nav-mobile "
      className="block bg-black/33 backdrop-blur-[33px] md:hidden p-2 fixed top-0 z-20 w-full text-base "
    >
      <motion.main className="flex items-center top-0 z-30 w-full">
        <MarkButton
          name="logo-button press to go to top"
          id="mark-mobile"
          linkTarget="#"
          width={34}
          props="inline-flex items-center p-0"
        >
          <MarkButton linkTarget="" />
        </MarkButton>

        <MenuButton
          open={isOpen}
          setState={setIsOpen}
          lineColor="var(--color-stone-50)"
        />
        {isOpen && (
          <aside className="fixed  text-black top-0 right-0 p-2 w-full h-screen bg-stone-50 z-50">
            <MenuCloseButton
              open={isOpen}
              setState={setIsOpen}
              lineColor="black"
            />
            <div className="flex flex-col h-full w-full items-center justify-center">
              <ul className="flex flex-col p-4 text-secondary w-full items-center justify-center">
                {NavLinks.map((link) => (
                  <li key={link.name} className="">
                    <BaseLink
                      props="p-4 text-secondary"
                      color={"black"}
                      onClick={() => setIsOpen(false)}
                      text={link.name}
                      linkTarget={link.href}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </motion.main>
    </motion.nav>
  );
};
export default NavMobile;
