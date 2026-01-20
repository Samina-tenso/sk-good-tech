"use client";
import React from "react";
import Link from "next/link";
import { PrimaryButton, SecondaryButton } from "../ui/buttons/index";
import { MarkWhite } from "../ui/assets/logos/Mark";
import { TextWhite } from "../ui/assets/logos/Text";
import { BaseLink } from "../ui/buttons/index";
import { NavLinks } from "./Nav";
import { LinkedinLogo } from "../ui/assets/logos";
import Services from "./Services";
import services from "../content/services.json";
import { s } from "framer-motion/dist/types.d-Cjd591yU";


const Footer = () => {
  const servicesList = services.services;
  return (
    <footer className="relative bottom-0 h-fit bg-teal-900 text-main-light px-section-x-mobile md:px-section-x py-section-y-mobile md:pt-section-y pb-[20vh] overflow-hidden">
      <div className="flex flex-col gap-[8vh] md:flex-row md:justify-between items-start font-family-primary text-base  font-family-secondary">
        <div className=" flex flex-col gap-[8vh]">
          <div className=" flex flex-row max-w-[14vw] gap-4 items-center ">
            <MarkWhite />
            <TextWhite />
          </div>
          <div className=" flex flex-col gap-[8vh] text-base">
            <div>
              <h2>Have a project in mind? </h2>{" "}
              <p>
                Contact us to book a free consultation. <br /> We can show you how
                to build smarter solutions together.
          </p>
          
          </div>
          <div className=" text-detail flex flex-col gap-[4vh]">
            <Link className="flex items-start underline underline-offset-2 gap-4" href="https://www.linkedin.com/company/sk-good-tech">
              <p>LinkedIn</p> <LinkedinLogo />
            </Link>
            <div className="text-main-light/50">
            <p>© 2024 SK Good Tech</p>
            <p>All rights reserved</p>
            </div>
          </div>
        </div>
        </div>
        <div className=" flex flex-col gap-[4vh]">
          <h4 className="text-detail">Contact</h4>
          <Link className="text-base underline underline-offset-4 hover:text-teal active:text-teal-dark"  href="mailto:info@skgood.tech">info@skgood.tech</Link>
          </div>
          <div className="flex flex-col gap-[4vh] ">
          <h4 className="  text-detail ">Services</h4>
          <div className=" flex flex-col  space-y-4 text-base">
            {servicesList.map((s, index) => (
              <p
                key={index}
                className="text-base"
              >
                {s.title}
              </p>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-[4vh] ">
          <h4 className="  text-detail ">Navigation</h4>
          <div className=" flex flex-col  space-y-4 text-base">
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
    </footer>
  );
};

export default Footer;
