import React from "react";
import Image from "next/image";
const CtaMini = ({}: {}) => {
  return (
    <div className="flex flex-col mb-2 rounded-full gap-1 md:gap-2 md:self-center items-center w-[50px] h-[50px] ">
      <Image
        alt="Cta Mini Image"
        src="/mark.svg"
        width={50}
        height={50}
        className=""
        priority={true}
        style={{ objectFit: "contain" }}
      />
      <div className="flex flex-col items-center text-center gap-1">
        <h4 className="text-detail font-bold">name</h4>
        <p className="text-detail text-zinc-400">title</p>
      </div>
    </div>
  );
};

export default CtaMini;
