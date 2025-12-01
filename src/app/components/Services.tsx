import React from "react";
import services from "../content/services.json";
import { List, ListItem } from "@/app/ui/list";

const Services = () => {
  const servicesList = services.services;
  return (
    <section
      id="services"
      key={"services"}
      className="flex flex-col gap-[8vh] leading-none  bg-gradient-to-b from-zinc-100 from-10% to-main-light to-90% my-section-y-mobile px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <div className="text-secondary font-family-primary mb-8 w-full items-center justify-center flex">
        <h2> Our Services</h2>
      </div>
      <List>
        {servicesList.map((s, index) => (
          <ListItem
            key={index}
            title={s.title}
            description={s.description}
          ></ListItem>
        ))}
      </List>
    </section>
  );
};
export default Services;
