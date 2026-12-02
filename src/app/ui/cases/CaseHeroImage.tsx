"use client";

import React, { useState } from "react";
import Image from "next/image";
import BackgroundWrapper from "../assets/BackgroundWrapper";

type CaseHeroImageProps = {
  src: string;
  alt: string;
};

// Case background photo with its dark overlay. If the photo fails to load,
// both are removed so the gradient fallback underneath shows instead.
const CaseHeroImage = ({ src, alt }: CaseHeroImageProps) => {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <>
      <BackgroundWrapper
        id="case-background-image-overlay"
        bgColor="main-dark"
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="w-full h-full"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </>
  );
};

export default CaseHeroImage;
