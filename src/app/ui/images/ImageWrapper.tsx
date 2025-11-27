"use client";
import React from "react";
import Image from "next/image";

interface ImageWrapperProps {
  src: string;
  alt: string;
  className?: string;
 
}

const ImageWrapper = ({ src, alt, className }: ImageWrapperProps) => {
  return (
    <div className={`w-full h-full overflow-hidden ${className}`}>
      <Image src={src} alt={alt} width="100" height="100" />
    </div>
  );
};

export default ImageWrapper;