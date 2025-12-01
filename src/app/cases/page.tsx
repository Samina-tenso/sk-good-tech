import { fetchAllCases } from "../data/cases";
import { CaseCard, CaseGrid } from "../ui/cases";
import { BaseLink } from "../ui/buttons";
import ArrowSVG from "../ui/assets/Arrow";
export default async function casesPage() {
  const cases = await fetchAllCases(); // dont want to refetch on client side memoize data
  console.log("Cases Data:", cases); // Debug log

  if (!cases || cases.length === 0) {
    return <p>No cases found.</p>;
  }
  // const numColumns = 3;
  // const batched = batchArray({ cases, numColumns }); // ✅ Single call, no await needed

  // // ✅ Debug with safety checks
  // console.log("Batched Cases:", batched);
  // console.log("First column cases count:", batched[0]?.cases?.length);

  // if (batched[0]?.cases?.length > 0) {
  //   const firstCase = batched[0].cases[0];
  //   console.log("First Case:", firstCase);
  //   console.log("First Case Title:", firstCase.title);
  //   console.log("Available keys:", Object.keys(firstCase));
  // } else {
  //   console.log("No cases in first column");
  // }

  return (
    <section
      id="cases-page"
      className="bg-main-dark relative px-section-x-mobile md:px-section-x py-section-y-mobile md:py-section-y "
    >
      <div className="flex flex-col text-main-light pb-16 mt-[16vh] md:pb-24 ">
        <h1 className="text-primary font-family-primary mr-auto text-left ">
          All Cases
        </h1>
      </div>

      <CaseGrid
        id="cases-grid"
        cases={cases}
        bgColor={"bg-main-dark"}
        props={""}
      >
        {cases.map((c, index) => (
          <CaseCard
            title={c.title}
            abstract={c.abstract}
            image={c.image}
            key={index}
          >
            <BaseLink
              id={`case-${index}-learn-more-button`}
              key={`case-${index}-button`}
              color="var(--color-main-light)"
              linkTarget={`cases/${c.slug}`}
              text="Learn More"
            >
              <ArrowSVG color="currentColor" />
            </BaseLink>
          </CaseCard>
        ))}
      </CaseGrid>
    </section>
  );
}
