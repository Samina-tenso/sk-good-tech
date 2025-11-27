
// import React from "react";
// import {CaseCard} from "../cases/index";
// import {BaseLink} from "../buttons/index";
// import {ArrowSVG} from "../assets/index";


// const ScrollGrid = ({ batched }: { batched: { cases: Array<{ title: string; abstract: string; slug: string }> }[] }) => {
//   return (
// <div>
//   <div className="grid xs:grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 divide-x-1 divide-zinc-200 border-x-1 border-zinc-200">
//     <div
//       id="column-1"
//       className=" flex flex-col xl:flex-none w-full h-full"
//     >
//       <div className="sticky top-[4rem] aspect-square  flex flex-col gap-y-24 justify-end p-8  text-secondary font-family-primary  border-b-1 border-zinc-200">
//         <h1>Cases</h1>
//       </div>
//     </div>
//     <div
//       id="column-2"
//       className="flex flex-col xl:flex-none w-full h-full "
//     >
//       <div className=" hidden md:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
//       <div className=" sticky top-[4rem] text-black aspect-[0.7]  aspect-square  flex flex-col gap-y-24 justify-between  p-0">
//         {batched[0].cases.map((caseItem, index) => (
//           <CaseCard
//             key={caseItem.slug || index}
//             title={caseItem.title}
//             abstract={caseItem.abstract}
//           >
//             <BaseLink
//               key={"case-secondary-button"}
//               color="black"
//               linkTarget={`cases/${caseItem.slug}`}
//               text="Learn More"
//             >
//               <ArrowSVG color="currentColor" />
//             </BaseLink>
//           </CaseCard>
//         ))}
//       </div>
//       <div className="hidden xl:block pointer-events-none aspect-square  flex flex-col gap-y-24 justify-between  p-0"></div>
//     </div>
//     <div
//       id="column-3"
//       className="flex flex-col xl:flex-none w-full h-full "
//     >
//       <div className="hidden xl:block pointer-events-none  aspect-square flex flex-col gap-y-24  justify-between  p-0"></div>
//       <div className="hidden xl:block pointer-events-none   aspect-square   flex flex-col gap-y-24 justify-between  p-0"></div>
//       <div className=" sticky top-[4rem]   aspect-[0.7]  aspect-square flex flex-col gap-y-24 justify-between  p-0">
//         {batched[1].cases.map((caseItem, index) => (
//           <CaseCard
//             key={caseItem.slug || index}
//             title={caseItem.title}
//             abstract={caseItem.abstract}
//           >
//             <BaseLink
//               key={"case-secondary-button"}
//               color="black"
//               linkTarget={`cases/${caseItem.slug}`}
//               text="Learn More"
//             >
//               <ArrowSVG color="currentColor" />
//             </BaseLink>
//           </CaseCard>
//         ))}
//       </div>
//       <div className="hidden xl:block pointer-events-none aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
//     </div>
//     <div
//       id="column-4"
//       className="flex flex-colw-full h-full"
//     >
//       <div className="hidden  xl:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
//       <div className="hidden  xl:block  pointer-events-none aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
//       <div className="hidden xl:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
//       <div className=" sticky top-[4rem] aspect-[0.7]  aspect-square  flex flex-col gap-y-24 justify-between  p-0">
//         {batched[2].cases.map((caseItem, index) => (
//           <CaseCard
//             key={caseItem.slug || index}
//             title={caseItem.title}
//             abstract={caseItem.abstract}
//           >
//             <BaseLink
//               key={"case-secondary-button"}
//               color="black"
//               linkTarget={`cases/${caseItem.slug}`}
//               text="Learn More"
//             >
//               <ArrowSVG color="currentColor" />
//             </BaseLink>
//           </CaseCard>
//         ))}
//       </div>
//       <div className=" hidden sm:block pointer-events-none  aspect-square flex flex-col gap-y-24 justify-between  p-0"></div>
//     </div>
//   </div>
// </div>
//   );
// }