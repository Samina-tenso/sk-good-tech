import { CaseDataProps } from "../types/index";
interface batchedCasesProps {
  cases: CaseDataProps[];
}

export default function batchArray({
  cases,
  numColumns,
}: batchedCasesProps & { numColumns: number }) {
  const result: batchedCasesProps[] = Array.from(
    { length: numColumns },
    () => ({
      cases: [],
    })
  );
  cases.forEach((item, index) => {
    result[index % numColumns].cases.push(item);
  });
  return result;
}
