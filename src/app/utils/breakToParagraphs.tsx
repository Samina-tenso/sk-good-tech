import React from "react";

export default function breakToParagraphs(text: string): React.ReactElement[] {
  return text.split("\n").map((str, index) => (
    <p key={index} className="mb-4 last:mb-0">
      {str}
    </p>
  ));
}
