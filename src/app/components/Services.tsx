import React from "react";
import services from "../content/services.json";
import { List, ListItem } from "@/app/ui/list";

const Services = () => {
  const servicesList = services.services;
  return (
    <section
      id="services"
      key={"services"}
      className="bg-stone-50 flex flex-col leading-[1] px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y"
    >
      <div className="">
        <h2 className="text-base "> Our Services</h2>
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
