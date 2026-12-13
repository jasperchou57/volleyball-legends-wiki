import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { update100Clans as clans, update100SourceUrl } from "@/data/update-100";

export const metadata: Metadata = {
  title: "Volleyball Legends Clans Guide: Level 30 & Clan Points",
  description: "Learn the level 30 Clan requirement in Volleyball Legends, the 12-to-24 member capacity, ranked Clan Points, Clan Track and first-season rewards.",
  alternates: { canonical: "/guides/clans" },
};

export default function ClansGuidePage() {
  return <div className="container mx-auto max-w-5xl px-4 py-10">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
      <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" />
      <Link href="/guides" className="hover:text-white">Guides</Link><ChevronRight className="h-4 w-4" aria-hidden="true" />
      <span className="text-white">Clans</span>
    </nav>
    <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 100</p>
      <h1 className="mt-3 text-4xl font-heading font-black text-white md:text-5xl">Volleyball Legends Clans Guide</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted md:text-lg">Create or join a Clan at level {clans.minimumLevel}+. Play ranked to earn Clan Points and unlock Clan Track rewards.</p>
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        {[["Level required", `${clans.minimumLevel}+`], ["Starting capacity", `${clans.startingMembers} members`], ["Maximum capacity", `${clans.maximumMembers} members`]].map(([label, value]) => <div key={label} className="rounded-2xl border border-white/10 bg-background/60 p-4"><dt className="text-xs text-muted">{label}</dt><dd className="mt-2 text-xl font-bold text-white">{value}</dd></div>)}
      </dl>
    </section>
    <section id="joining" className="mt-8 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">Before creating or joining a Clan</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-muted">
        <li>Reach level {clans.minimumLevel}. This requirement applies to both creating and joining a Clan.</li>
        <li>Check the Clan’s member count. New Clans start with {clans.startingMembers} places and can grow to {clans.maximumMembers}.</li>
        <li>Review the requirements shown in-game before confirming. Look for the Clan tag and emblem beside your name and on your profile.</li>
      </ol>
    </section>
    <section id="points" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">Clan Points and Clan Track</h2>
      <p className="mt-3 text-sm leading-7 text-muted">Earn Clan Points in ranked to unlock Clan Track rewards. Check the in-game Track for its milestones and rewards before planning your matches.</p>
      <Link href="/guides/ranks" className="mt-4 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">Prepare for ranked play</Link>
    </section>
    <section id="season-rewards" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">First Clan Season rewards</h2>
      <p className="mt-3 text-sm leading-7 text-muted">The Top {clans.rewardedClans.toLocaleString("en-US")} clans receive rewards when the first Clan Season ends, announced for {clans.firstSeasonEnd}. Check the in-game leaderboard and reward details as you progress.</p>
    </section>
    <a href={update100SourceUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update 100 announcement</a>
  </div>;
}
