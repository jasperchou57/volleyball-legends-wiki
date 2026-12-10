import type { RateMode } from "./secret-event";
import type { ChaseTarget } from "./reroll-advice";
import { rerollStyles } from "./style-roll-status";

export const MAX_SPIN_BUDGET = 100000;

export type SpinBudgetQuery = Record<string, string | string[] | undefined>;
export type SpinBudgetPlan = {
  spins: number;
  mode: RateMode;
  pool?: "style";
  style?: { slug: string; name: string };
  rarity?: "Evo";
};

export type RerollAdvisorPlan = Omit<SpinBudgetPlan, "rarity"> & {
  rarity?: ChaseTarget;
  keep?: boolean;
};

export function readToolPlanQuery(params: URLSearchParams): SpinBudgetQuery {
  const query: SpinBudgetQuery = {};
  for (const key of ["spins", "mode", "pool", "target", "rarity", "keep"]) {
    const values = params.getAll(key);
    query[key] = values.length > 1 ? values : values[0];
  }
  return query;
}

function readPlanParams(query: SpinBudgetQuery, defaultSpins: number): Omit<SpinBudgetPlan, "rarity"> {
  const value = typeof query.spins === "string" && /^\d+$/.test(query.spins)
    ? Number(query.spins) : NaN;
  const spins = Number.isSafeInteger(value) && value >= 0 && value <= MAX_SPIN_BUDGET ? value : defaultSpins;
  const mode = query.mode === "baseline" || query.mode === "event" ? query.mode : "auto";
  const style = rerollStyles.find(entry => entry.slug === query.target);
  return {
    spins, mode,
    ...(query.pool === "style" || style ? { pool: "style" as const } : {}),
    ...(style ? { style } : {}),
  };
}

export function readSpinBudgetParams(query: SpinBudgetQuery): SpinBudgetPlan {
  const plan = readPlanParams(query, 50);
  return query.rarity === "evo" ? { spins: plan.spins, mode: plan.mode, rarity: "Evo" } : plan;
}

export function readRerollAdvisorParams(query: SpinBudgetQuery): RerollAdvisorPlan {
  const plan = readPlanParams(query, 80);
  const rarity = query.rarity === "Secret" || query.rarity === "Limited Secret" || query.rarity === "Ultra"
    ? query.rarity : undefined;
  return {
    ...plan,
    ...(!plan.style && rarity ? { rarity } : {}),
    ...(query.keep === "yes" || query.keep === "no" ? { keep: query.keep === "yes" } : {}),
  };
}

export function spinBudgetPlanHref(plan: SpinBudgetPlan) {
  const query = new URLSearchParams({ spins: String(plan.spins), mode: plan.mode });
  if (plan.rarity === "Evo") query.set("rarity", "evo");
  else {
    const style = rerollStyles.find(entry => entry.slug === plan.style?.slug);
    if (plan.pool === "style" || style) query.set("pool", "style");
    if (style) query.set("target", style.slug);
  }
  return `/tools/spin-budget?${query}`;
}

export function spinBudgetHref(spins: number, mode: RateMode, target?: string) {
  const query = new URLSearchParams({ spins: String(spins), mode, pool: "style" });
  const style = rerollStyles.find(entry => entry.slug === target);
  if (style) query.set("target", style.slug);
  return `/tools/spin-budget?${query}`;
}

export function rerollAdvisorHref(spins: number, mode: RateMode, target?: string, preferences?: {
  rarity: ChaseTarget;
  keep: boolean;
}) {
  const query = new URLSearchParams({ spins: String(spins), mode, pool: "style" });
  const style = rerollStyles.find(entry => entry.slug === target);
  if (style) query.set("target", style.slug);
  if (preferences) {
    if (!style) query.set("rarity", preferences.rarity);
    query.set("keep", preferences.keep ? "yes" : "no");
  }
  return `/tools/reroll-advisor?${query}`;
}
