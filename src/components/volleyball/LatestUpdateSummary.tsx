import Link from "next/link";
import { latestGameUpdate } from "@/data/volleyball";

export function LatestUpdateSummary({ showCodeDetails = true }: { showCodeDetails?: boolean }) {
  return <div className="rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-teal">Released {latestGameUpdate.releasedAt} · ET</p>
    <h2 className="mt-3 text-3xl font-heading font-bold text-white">Update 99: Season 21 &amp; Feiko Return</h2>
    <p className="mt-3 text-muted leading-7">{latestGameUpdate.summary}</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {[
        ["Season 21: Christmas", "Christmas cosmetics, an Advent Calendar, two new maps and two bundles."],
        ["Feiko returns", "Announced to end December 19, 2026 at 11:30 AM ET. Confirm the Style pool before rolling."],
        ["48-hour 2× Lucky event", "Dec 5, 11:30 AM ET – Dec 7, 11:30 AM ET. Any Secret Style/Ability chance: 1%; Secret pity: 100 spins."],
        showCodeDetails
          ? ["Three new codes", "UPDATE_99, SEASON_21, and LET_IT_SNOW offer 10 Lucky Style Spins and 5 Lucky Ability Spins in total."]
          : ["Plan for Feiko", "Compare styles and set a spin budget. Secret pity guarantees the rarity, not Feiko."],
      ].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-background/60 p-4"><p className="font-semibold text-white">{title}</p><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div>)}
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <Link href="/updates/update-99" className="inline-flex rounded-full bg-gradient-to-r from-accent-orange to-accent-teal px-5 py-3 font-semibold text-white">Read Update 99 notes</Link>
      <Link href="/styles/feiko" className="text-accent-teal underline underline-offset-4">Feiko guide</Link>
      <Link href="/tools/style-compare?a=feiko" className="text-accent-teal underline underline-offset-4">Compare Feiko</Link>
    </div>
  </div>;
}
