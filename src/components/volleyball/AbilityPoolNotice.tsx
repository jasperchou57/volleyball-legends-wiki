import Link from "next/link";
import { update101AbilityNotices, update101AbilityPoolChange, update101MagPullFix, update101HotfixSourceUrl, update101SourceUrl } from "@/data/update-101";
import { abilitySpinBudgetHref } from "@/lib/volleyball/spin-budget-params";

export function AbilityPoolNotice({ slug }: { slug: string }) {
  if (!update101AbilityNotices[slug]) return null;
  return <section id="ability-pool" className="mt-6 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
    <h2 className="text-2xl font-heading font-bold text-white">Before you roll</h2>
    <p className="mt-3 text-sm leading-7 text-slate-200">{update101AbilityPoolChange}</p>
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
      <Link href={abilitySpinBudgetHref(slug)} className="font-semibold text-accent-teal underline underline-offset-4">Plan Lucky Ability Spins</Link>
      <a href={update101SourceUrl} target="_blank" rel="noreferrer" className="text-muted underline underline-offset-4 hover:text-white">Official Update 101</a>
    </div>
    <details className="mt-5 border-t border-white/10 pt-4 text-sm leading-6">
      <summary className="cursor-pointer font-semibold text-white hover:text-accent-teal">{update101MagPullFix.question}</summary>
      <p className="mt-2 text-slate-200">{update101MagPullFix.action}</p>
      <a href={update101HotfixSourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-muted underline underline-offset-4 hover:text-white">Official hotfix</a>
    </details>
  </section>;
}
