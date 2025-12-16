interface ClientDetailsProps {
  name: string;
  description: string;
}

interface CaseDetailsProps {
  industry: Array<string>;
  year: string;
  services: Array<string>;
}
interface CaseSectionProps {
  title: string;
  content: string;
  subpoints?: string[];
}
interface CaseDataProps {
  slug: string;
  title: string;
  abstract: string;
  image: string;
  url: string;
  client: ClientDetailsProps;
  details: CaseDetailsProps;
  sections: CaseSectionProps[];
}

interface CaseBackgroundProps {
  clientDetails: ClientDetailsProps;
  caseDetails: CaseDetailsProps;
}

interface CaseContentProps {
  title: string;
  sections: CaseSectionProps[];
}

export type {
  CaseDataProps,
  ClientDetailsProps,
  CaseDetailsProps,
  CaseSectionProps,
  CaseBackgroundProps,
  CaseContentProps,
};

// Interface segregation principle
// Split large interfaces into smaller, focused ones
