"use client";

import { useSearchParams } from "next/navigation";
import { readSpinBudgetParams, type SpinBudgetQuery } from "@/lib/volleyball/spin-budget-params";
import { SpinBudgetCalculator } from "./SpinBudgetCalculator";

export function SpinBudgetFromQuery() {
  const params = useSearchParams();
  const query: SpinBudgetQuery = {};
  for (const key of ["spins", "mode", "pool", "target"]) {
    const values = params.getAll(key);
    query[key] = values.length > 1 ? values : values[0];
  }
  const initialPlan = readSpinBudgetParams(query);
  return <SpinBudgetCalculator key={JSON.stringify(initialPlan)} initialPlan={initialPlan} />;
}
