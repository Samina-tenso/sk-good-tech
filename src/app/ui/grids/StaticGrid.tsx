// import React from "react";

// import { CaseCard } from "../cases/index";
// import { BaseLink } from "../buttons/index";
// import {ArrowSVG} from "../assets/index";


// export const StaticGrid = () => {
//   return (  
// <div className="grid grid-cols-1 md:grid-cols-3 divide-x-1 divide-zinc-200 ">
// {cases.cases.map((c, index) => (
//   <div
//     className="column-span-1 flex flex-col w-full h-full border-zinc-200"
//     key={index}
//   >
//     <div className=" h-48 w-full pointer-events-none flex flex-col divide-solid justify-between p-0"></div>
//     <CaseCard title={c.title}>
//       <BaseLink
//         key={"case-secondary-button"}
//         color="black"
//         linkTarget={`cases/${c.title}`}
//         text="Learn More"
//       >
//         <ArrowSVG color="currentColor" />
//       </BaseLink>
//     </CaseCard>
//     <div className=" h-48 w-full pointer-events-none flex flex-col justify-between p-0"></div>
//   </div>
// ))}
// </div>
//   );
// };
