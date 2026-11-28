import Link from "next/link";
import { latestGameUpdate } from "@/data/volleyball";
import { korutoMechanic, korutoConstraint } from "@/data/update-98";

export function LatestUpdateSummary({ showCodeDetails = true }: { showCodeDetails?: boolean }) {
  return <div className="rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-teal">Released {latestGameUpdate.releasedAt}</p>
    <h2 className="mt-3 text-3xl font-heading font-bold text-white">Update 98: Koruto &amp; 2× Lucky Event</h2>
    <p className="mt-3 text-muted leading-7">{latestGameUpdate.summary}</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {[
        ["New Secret style: Koruto", korutoMechanic],
        ["Choose your shot", korutoConstraint],
        ["48-hour 2× Lucky event", "Nov 28, 11:30 AM ET – Nov 30, 11:30 AM ET. Any Secret Style/Ability chance: 1%; Secret pity: 100 spins."],
        showCodeDetails
          ? ["Three new codes", "UPDATE_98, KORUTO, and HIGH_NOON offer 10 Lucky Style Spins and 5 Lucky Ability Spins in total."]
          : ["Koruto’s release window", "Announced to end December 12, 2026 at 11:30 AM ET. Confirm the Style pool before rolling."],
      ].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-background/60 p-4"><p className="font-semibold text-white">{title}</p><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div>)}
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <Link href="/updates/update-98" className="inline-flex rounded-full bg-gradient-to-r from-accent-orange to-accent-teal px-5 py-3 font-semibold text-white">Read Update 98 notes</Link>
      <Link href="/styles/koruto" className="text-accent-teal underline underline-offset-4">Koruto DRAW guide</Link>
      <Link href="/tools/style-compare?a=koruto" className="text-accent-teal underline underline-offset-4">Compare Koruto</Link>
    </div>
  </div>;
}
