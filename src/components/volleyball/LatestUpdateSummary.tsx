import Link from "next/link";
import { latestGameUpdate } from "@/data/volleyball";
import { christmasReturns } from "@/data/update-101";
import { ChristmasStyleRotation } from "./StyleReturnStatus";

export function LatestUpdateSummary({ showCodeDetails = true }: { showCodeDetails?: boolean }) {
  return <div className="rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-teal">Released {latestGameUpdate.releasedAt} · ET</p>
    <h2 className="mt-3 text-3xl font-heading font-bold text-white">Update 101: Christmas Returns &amp; Lead Feet</h2>
    <p className="mt-3 text-muted leading-7">Check the Style rotation and the Christmas 2× Lucky schedule.</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-background/60 p-4"><ChristmasStyleRotation /></div>
      {[
        ["Christmas present #1", christmasReturns.present, "/updates/update-101#match-gifts", "See Santa and elf rewards"],
        ["Continuous 2× Lucky event", "Dec 19, 11:30 AM ET – Jan 1, 2027, 12:00 AM ET. Secret-rarity chance: 1%; Secret pity: 100 spins.", "/guides/pity-system", "Pity and event dates"],
        ["Lead Feet returns", "Lead Feet replaces Mag Pull in the Ability pool until January 9. A hotfix covers affected Mag Pull rolls after the pool change.", "/abilities/lead-feet", "Pool change and hotfix"],
      ].map(([title, text, href, label]) => <div key={title} className="rounded-2xl border border-white/10 bg-background/60 p-4"><p className="font-semibold text-white">{title}</p><p className="mt-2 text-sm leading-6 text-muted">{text}</p><Link href={href} className="mt-3 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">{label}</Link></div>)}
    </div>
    {showCodeDetails && <p className="mt-4 text-sm leading-6 text-muted">Update 101 launch codes: UPDATE_101, MERRY_CHRISTMAS and LEAD_FEET_IS_BACK offer 10 Lucky Style Spins and 5 Lucky Ability Spins in total.</p>}
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <Link href="/updates/update-101" className="inline-flex rounded-full bg-gradient-to-r from-accent-orange to-accent-teal px-5 py-3 font-semibold text-white">Read Update 101 notes</Link>
      <Link href="/codes#christmas-codes" className="text-accent-teal underline underline-offset-4">Christmas code deadlines</Link>
      <Link href="/updates/update-101#stylotron" className="text-accent-teal underline underline-offset-4">How to track returns in the lobby</Link>
    </div>
  </div>;
}
