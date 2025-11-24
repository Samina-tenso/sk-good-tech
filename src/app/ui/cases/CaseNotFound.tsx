import React from "react";
import Link from "next/link";

const CaseNotFound: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-center">
      <h1 className="text-2xl font-bold text-dark-green mb-4">
        Case Not Found
      </h1>
      <p className="text-gray-600">
        The requested case study could not be found.
      </p>
      <BackToCasesLink />
    </div>
  </div>
);
// back to cases page link

const BackToCasesLink = () => (
  <div className="mt-4  ">
    <Link href="/cases">&larr; Back to Cases</Link>
  </div>
);

export default CaseNotFound;
