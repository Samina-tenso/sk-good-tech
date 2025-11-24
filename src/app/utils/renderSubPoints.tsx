import React from "react";

export default function renderSubPoints(subpoints: string[]) {
  return (
    <ul>
      {subpoints.map((point, index) => (
        <li key={index} className="list-disc list-inside">
          {point}
        </li>
      ))}
    </ul>
  );
}
