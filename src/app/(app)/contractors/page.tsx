import { getContractors } from "@/lib/data";

import { ContractorsSearch } from "./contractors-search";

export const metadata = {
  title: "Find Contractors",
};

export default async function ContractorsPage() {
  const contractors = await getContractors();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Find Contractors</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Search and connect with trusted subcontractors.
        </p>
      </div>

      <ContractorsSearch contractors={contractors} />
    </div>
  );
}
