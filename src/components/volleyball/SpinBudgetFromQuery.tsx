"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { readSpinBudgetParams, readToolPlanQuery } from "@/lib/volleyball/spin-budget-params";
import { SpinBudgetCalculator } from "./SpinBudgetCalculator";

export function SpinBudgetFromQuery() {
  const params = useSearchParams();
  const query = params.toString();
  const lastWritten = useRef(query);
  const [navigation, setNavigation] = useState(() => ({
    version: 0,
    plan: readSpinBudgetParams(readToolPlanQuery(new URLSearchParams(query))),
  }));
  const recordWrite = useCallback((value: string) => { lastWritten.current = value; }, []);

  useEffect(() => {
    if (query === lastWritten.current) return;
    lastWritten.current = query;
    const plan = readSpinBudgetParams(readToolPlanQuery(new URLSearchParams(query)));
    setNavigation(previous => ({ version: previous.version + 1, plan }));
  }, [query]);

  return <SpinBudgetCalculator key={navigation.version} initialPlan={navigation.plan} onUrlChange={recordWrite} />;
}
