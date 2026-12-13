import Link from "next/link";
import { latestGameUpdate } from "@/data/volleyball";

export function LatestUpdateSummary({ showCodeDetails = true }: { showCodeDetails?: boolean }) {
  return <div className="rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-teal">Released {latestGameUpdate.releasedAt} · ET</p>
    <h2 className="mt-3 text-3xl font-heading font-bold text-white">Update 100: Clans &amp; Timeskip Hinto Return</h2>
    <p className="mt-3 text-muted leading-7">{latestGameUpdate.summary}</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {[
        ["Clans", "Create or join at level 30+. Earn Clan Points in ranked to unlock Clan Track rewards.", "/guides/clans", "Clan requirements"],
        ["Timeskip Hinto returns", "Return ends December 19, 2026 at 11:30 AM ET. Masteries offer extra rewards. Check the Style pool before rolling.", "/styles/timeskip-hinto", "TSH guide"],
        ["48-hour 2× Lucky event", "Dec 12, 11:30 AM ET – Dec 14, 11:30 AM ET. Secret-rarity chance: 1%; Secret pity: 100 spins.", "/guides/pity-system", "Pity and event dates"],
        ["AFK spin wheel", "The AFK Place adds a 10-minute spin wheel with Lucky Spin rewards.", "/guides/afk-mode", "AFK reward guide"],
      ].map(([title, text, href, label]) => <div key={title} className="rounded-2xl border border-white/10 bg-background/60 p-4"><p className="font-semibold text-white">{title}</p><p className="mt-2 text-sm leading-6 text-muted">{text}</p><Link href={href} className="mt-3 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">{label}</Link></div>)}
    </div>
    {showCodeDetails && <p className="mt-4 text-sm leading-6 text-muted">New codes: UPDATE_100, TSH_IS_BACK and CLANS offer 10 Lucky Style Spins and 5 Lucky Ability Spins in total.</p>}
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <Link href="/updates/update-100" className="inline-flex rounded-full bg-gradient-to-r from-accent-orange to-accent-teal px-5 py-3 font-semibold text-white">Read Update 100 notes</Link>
      <Link href="/tools/style-compare?a=timeskip-hinto" className="text-accent-teal underline underline-offset-4">Compare Timeskip Hinto</Link>
      <Link href="/tools/reroll-advisor?target=timeskip-hinto" className="text-accent-teal underline underline-offset-4">Plan Lucky Spins</Link>
    </div>
  </div>;
}
