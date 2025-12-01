"use client";
import React from "react";
import { PrimaryButton } from "../ui/buttons/index";
import { MarkWhite } from "../ui/assets/logos/Mark";
import { TextWhite } from "../ui/assets/logos/Text";
import { BaseLink } from "../ui/buttons/index";
import { NavLinks } from "./Nav";

const Footer = () => {
  return (
    <footer className="relative h-[100vh] bg-transparent text-main-light px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y overflow-hidden">
      {/* Content */}

      <div className="@container z-1 flex flex-col gap-8 mt-8 md:flex-row items-start md:justify-between min-gap-2 text-base  ">
        <div className="flex flex-col h-fit gap-8">
          <div className="flex items-center space-x-4  pb-4 h-fit">
            <div>
              <MarkWhite />
            </div>
            <div>
              <TextWhite />
            </div>
          </div>
          <div className="gap-4 md:gap-8 flex flex-col  md:max-w-[45vw] font-secondary">
            <h2 className="text-secondary font-family-primary">
              Have a project in mind?{" "}
            </h2>{" "}
            <p className="text-base font-family-secondary font-light">
              Contact us to book a free consultation. We can show you how to
              build smarter solutions together.
            </p>
            <PrimaryButton
              key={"footer-email-button"}
              color="var(--color-main-dark)"
              text="Get in Touch"
              bgColor="var(--color-main-light)"
            />
          </div>
        </div>
        <div className="flex flex-col gap-8 ">
          <h4 className=" text-base ">Navigation</h4>
          <div className=" flex flex-col text-ingress space-y-4 ">
            {NavLinks.map((navLink, index) => (
              <BaseLink
                key={index}
                text={navLink.name}
                linkTarget={navLink.href}
                color="var(--color-main-light)"
              />
            ))}
          </div>
        </div>
      </div>
      <div
        className="absolute inset-0 -z-10 h-full w-full"
        style={{
          background:
            "radial-gradient(ellipse at 150% 100%, var(--color-main-light) 0%, var(--color-zinc-300) 35%, var(--color-teal-700) 70%, var(--color-main-dark) 100%)",
        }}
      ></div>
    </footer>
  );
};

export default Footer;
