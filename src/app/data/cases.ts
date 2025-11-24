import fs from "fs";
import path from "path";
import { CaseDataProps } from "../types";
// fetch all cases
export async function fetchAllCases(): Promise<CaseDataProps[]> {
  try {
    const caseDirectory = path.join(
      process.cwd(),
      "src",
      "app",
      "content",
      "cases"
    );
    const filenames = fs.readdirSync(caseDirectory);
    const cases = filenames.map((filename) => {
      const filePath = path.join(caseDirectory, filename);
      const fileContent = fs.readFileSync(filePath, "utf8");
      console.log("File Content:", fileContent); // Debug log
      return JSON.parse(fileContent) as CaseDataProps;
    });
    return cases;
  } catch (error) {
    console.error("Error fetching cases:", error);
    return [];
  }
}
// fetch single case
export async function fetchCaseBySlug(
  slug: string
): Promise<CaseDataProps | null> {
  try {
    const filePath = path.join(
      process.cwd(),
      "src",
      "app",
      "content",
      "cases",
      `${slug}.json`
    );
    const fileContent = fs.readFileSync(filePath, "utf8");
    console.log("File Content for slug", slug, ":", fileContent); // Debug log
    const rawData = JSON.parse(fileContent);
    console.log("Raw Data:", rawData); // Debug log
    const data = rawData;
    console.log("Case Data:", data); // Debug log

    return data as CaseDataProps;
  } catch (error) {
    console.error(`Error fetching case ${slug}:`, error);
    return null;
  }
}

//get static params
export async function getCaseSlugs(): Promise<string[]> {
  try {
    const casesDirectory = path.join(
      process.cwd(),
      "src",
      "app",
      "content",
      "cases"
    );
    const filenames = fs.readdirSync(casesDirectory);
    return filenames.map((filename) => filename.replace(".json", ""));
  } catch (error) {
    console.error("Error fetching case slugs:", error);
    return [];
  }
}
