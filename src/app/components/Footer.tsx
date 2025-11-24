"use client";
import React from "react";
import services from "../content/services.json";
import { MarkWhite } from "../ui/assets/logos/Mark";
import { TextWhite } from "../ui/assets/logos/Text";
import { BaseLink, SecondaryButton } from "../ui/buttons";
import { NavLinks } from "./Nav";

const Footer = () => {
  return (
    <footer className="relative h-fit bg-black text-stone-50 px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y overflow-hidden">
      {/* Content */}
      <div className="flex items-center space-x-4  pb-4 h-fit">
        <div>
          <MarkWhite />
        </div>
        <div>
          <TextWhite />
        </div>
      </div>
      <div className="@container flex flex-col gap-8 mt-8 md:flex-row  items-start md:justify-between min-gap-2 text-base  ">
        <div className="flex  flex-col h-fit gap-8">
          <div className=" md:max-w-[45vw] text-base font-secondary ">
            <p className="">
              Have a project in mind? Contact us to book a free consultation. We
              can show you how to build smarter solutions together.
            </p>
          </div>
          <p>
            <SecondaryButton
              key={"footer-email-button"}
              color="stone-50"
              text="sathvik@skgood.tech"
              linkTarget="mailto:sathvik@skgood.tech"
            />
          </p>
        </div>
        <div className="flex flex-col gap-8 ">
          <h4 className=" text-base ">Navigation</h4>
          <div className=" flex flex-col  text-ingress space-y-4 ">
            {NavLinks.map((navLink, index) => (
              <BaseLink
                key={index}
                text={navLink.name}
                linkTarget={navLink.href}
                color="var(--color-stone-50)"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
