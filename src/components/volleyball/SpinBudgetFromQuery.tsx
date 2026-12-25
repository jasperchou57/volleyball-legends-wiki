"use client";

import Link from "next/link";
import { rollTargetRarity } from "@/lib/volleyball/style-roll-status";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { rerollAdvisorHref, readSpinBudgetParams, readToolPlanQuery } from "@/lib/volleyball/spin-budget-params";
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

  const { style, spins, mode } = navigation.plan;
  if (style && rollTargetRarity(style.slug) === "Ultra") {
    return <div className="rounded-3xl border border-border bg-surface/80 p-6">
      <p className="text-slate-100">{style.name} is Ultra. Check Ultra odds in-game before spending your Lucky Style Spins.</p>
      <Link href={rerollAdvisorHref(spins, mode, style.slug)} className="mt-4 inline-block text-accent-teal underline">Plan {style.name} rolls in Reroll Advisor</Link>
    </div>;
  }
  return <SpinBudgetCalculator key={navigation.version} initialPlan={navigation.plan} onUrlChange={recordWrite} />;
}
