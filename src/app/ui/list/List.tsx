"use client";

import React from "react";
type ListProps = {
  children: React.ReactNode;
};

const List = ({ children }: ListProps) => {
  return <ul className="md:max-w-[100%] lg:max-w-[90%]">{children}</ul>;
};

export default List;
