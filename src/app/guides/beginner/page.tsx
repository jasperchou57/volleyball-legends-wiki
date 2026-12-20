import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SecretEventSchedule } from "@/components/volleyball/SecretEventSchedule";
import { season21Rewards } from "@/data/update-99";
import { christmasStyleEndsAt, update101AbilityPoolChange, update101SourceUrl } from "@/data/update-101";
import { abilitySpinBudgetHref } from "@/lib/volleyball/spin-budget-params";
import { StyleReturnStatus } from "@/components/volleyball/StyleReturnStatus";

export const metadata: Metadata = {
  title: "Volleyball Legends Beginner Guide",
  description:
    "A beginner guide for Volleyball Legends covering your first spins, role choices, early practice goals, and what to do before ranked.",
  alternates: { canonical: "/guides/beginner" },
};

const steps = [
  {
    title: "1. Learn one role before you chase rare styles",
    body: "New players lose more time bouncing between roles than they gain from a lucky spin. Pick one simple role first: spiker if you want clean point-ending reps, setter if you like control, or libero if you want to stabilize games.",
  },
  {
    title: "2. Practice serve timing and first touch immediately",
    body: "Bad serves and weak receives throw points faster than almost anything else. Before you care about a tier list, make sure you can serve with intent and keep the ball playable on defense.",
  },
  {
    title: "3. Check the event dates and Style pool before rolling",
    body: "Confirm your target is in the current Style pool and check the slot you will reroll. Follow the announced event dates when planning your Lucky Spins.",
    spinPlanning: true,
  },
  {
    title: "4. Hit ranked only after your fundamentals stop collapsing",
    body: "Community guides usually place ranked access around level 15. Use public matches to fix your control flow, jumping rhythm, and camera discipline before you care about ladder progress.",
  },
];

export default function BeginnerGuidePage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">Beginner Guide</span>
      </div>

      <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <h1 className="text-4xl font-heading font-black text-white md:text-5xl">
          Volleyball Legends Beginner Guide
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted md:text-lg">
          Start with the basics: what to practice, when to save spins, and which mistakes to work on before ranked.
        </p>
      </section>

      <section id="christmas-returns" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 101</p>
        <h2 className="mt-3 text-2xl font-heading font-bold text-white">Christmas returns: where to start</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Find STYLOTRON in the lobby to see returning styles, the next-return countdown and hints.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-background/60 p-5">
            <h3 className="text-lg font-heading font-bold text-white">Style returns: TSH and TSK</h3>
            <p className="mt-3 text-sm leading-7 text-muted">Update 101 brings Timeskip Hinto and Timeskip Kyamo back with Christmas nametags.</p>
            <p className="mt-2 text-sm leading-7 text-slate-200"><time dateTime={christmasStyleEndsAt}><StyleReturnStatus endsAt={christmasStyleEndsAt} recordedEnded={false} fallback="Announced end: December 23, 2026 at 11:30 AM ET." /></time></p>
            <p className="mt-2 text-sm leading-7 text-muted">Check the Style pool before spending Lucky Style Spins.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
              <Link href="/styles/timeskip-hinto" className="text-accent-teal underline underline-offset-4">TSH guide</Link>
              <Link href="/styles/timeskip-kyamo" className="text-accent-teal underline underline-offset-4">TSK guide</Link>
              <Link href="/tools/reroll-advisor?target=timeskip-hinto" className="text-accent-teal underline underline-offset-4">Plan TSH rolls</Link>
              <Link href="/tools/reroll-advisor?target=timeskip-kyamo" className="text-accent-teal underline underline-offset-4">Plan TSK rolls</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-background/60 p-5">
            <h3 className="text-lg font-heading font-bold text-white">Ability return: Lead Feet</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{update101AbilityPoolChange} Check the in-game pool before spending Lucky Ability Spins.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
              <Link href="/abilities/lead-feet#ability-pool" className="text-accent-teal underline underline-offset-4">Lead Feet guide</Link>
              <Link href={abilitySpinBudgetHref("lead-feet")} className="text-accent-teal underline underline-offset-4">Plan Lucky Ability Spins</Link>
            </div>
          </div>
        </div>
        <a href={update101SourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update 101 announcement</a>
      </section>

      <section className="mt-8 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Season 21: where to start</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Christmas rewards and an Advent Calendar are announced in Update 99. Open the in-game calendar for its current rewards and claim instructions.</p>
        <p className="mt-3 text-sm leading-7 text-muted">The {season21Rewards.afkBall.name} is listed for {season21Rewards.afkBall.mode} at {season21Rewards.afkBall.chance}. This chance is for the ball reward. The AFK spin wheel also offers Lucky Spins; check its rewards in-game.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
          <Link href="/guides/player-cards#season-21" className="text-accent-teal underline underline-offset-4">Find Season 21 cards</Link>
          <Link href="/guides/afk-mode" className="text-accent-teal underline underline-offset-4">Check AFK rewards</Link>
          <Link href="/updates/update-99#season-21" className="text-accent-teal underline underline-offset-4">See all Update 99 rewards</Link>
          <Link href="/style-return-dates" className="text-accent-teal underline underline-offset-4">Check current return dates</Link>
        </div>
      </section>

      <section className="mt-5 rounded-[2rem] border border-border bg-surface/80 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Clans unlock at level 30</h2>
        <p className="mt-3 text-sm leading-7 text-muted">At level 30+, you can create or join a Clan and earn Clan Points in ranked for Clan Track rewards.</p>
        <Link href="/guides/clans" className="mt-4 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">Check Clan requirements</Link>
      </section>

      <div className="mt-8 space-y-4">
        {steps.map((step) => (
          <section key={step.title} className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">{step.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
            {step.spinPlanning && <div className="mt-5 rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-4">
              <SecretEventSchedule />
              <p className="mt-3 text-sm leading-6 text-muted">During this event: 1% chance of any Secret Style or Ability and 100-spin Secret pity. Pity guarantees the rarity, not a particular Style or Ability.</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
                <Link href="/style-return-dates" className="text-accent-teal underline underline-offset-4">Check return dates</Link>
                <Link href="/guides/pity-system" className="text-accent-teal underline underline-offset-4">Understand Secret pity</Link>
                <Link href="/tools/spin-budget" className="text-accent-teal underline underline-offset-4">Estimate your spin budget</Link>
              </div>
            </div>}
          </section>
        ))}
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <Link href="/guides/controls" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-xl font-heading font-bold text-white">Controls</h2>
          <p className="mt-3 text-sm leading-6 text-muted">Start here if your camera, jump timing, or movement already feels awkward.</p>
        </Link>
        <Link href="/guides/how-to-serve" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-xl font-heading font-bold text-white">How to Serve</h2>
          <p className="mt-3 text-sm leading-6 text-muted">Serve timing is the cleanest beginner skill win and one of the fastest ways to stop giving points away.</p>
        </Link>
        <Link href="/guides/ranks" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-xl font-heading font-bold text-white">Ranks</h2>
          <p className="mt-3 text-sm leading-6 text-muted">Check this before you commit to ranked progression or ladder-focused role choices.</p>
        </Link>
      </section>
    </div>
  );
}
