import React from "react";

export default function renderSubPoints(subpoints: string[]) {
  return (
    <ul className="pl-6 mt-2 flex flex-col gap-2 list-disc list-outside ">
      {subpoints.map((point, index) => (
        <li key={index} className="pl-2">
          {point}
        </li>
      ))}
    </ul>
  );
}
