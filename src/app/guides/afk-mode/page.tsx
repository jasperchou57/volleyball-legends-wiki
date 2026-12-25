import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { christmasReturns } from "@/data/update-101";
import { update100SourceUrl } from "@/data/update-100";
import { season21Rewards, update99SourceUrl } from "@/data/update-99";

export const metadata: Metadata = {
  title: "Volleyball Legends AFK Guide: Spin Wheel & Moon Cloud Ball",
  description: "Find the AFK Place’s 10-minute spin wheel with Lucky Spin rewards, and distinguish it from the Moon Cloud Ball’s announced 0.08% AFK Mode chance.",
  alternates: { canonical: "/guides/afk-mode" },
};

export default function AfkModeGuidePage() {
  return <div className="container mx-auto max-w-5xl px-4 py-10">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
      <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" />
      <Link href="/guides" className="hover:text-white">Guides</Link><ChevronRight className="h-4 w-4" aria-hidden="true" />
      <span className="text-white">AFK Mode</span>
    </nav>
    <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
      <h1 className="text-4xl font-heading font-black text-white md:text-5xl">Volleyball Legends AFK Guide</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted md:text-lg">Check the AFK Place’s spin wheel and the Moon Cloud Ball reward before deciding what to wait for.</p>
    </section>
    <section id="christmas-presents" className="mt-8 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">Christmas present #1</h2>
      <p className="mt-3 leading-7 text-slate-200">{christmasReturns.present}</p>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <a href={christmasReturns.giftSource} target="_blank" rel="noreferrer" className="text-accent-teal underline">Gift announcement</a>
        <Link href="/updates/update-101#match-gifts" className="text-accent-teal underline">Ranked and Ice Fishing gifts</Link>
      </div>
    </section>
    <section id="spin-wheel" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 100</p>
      <h2 className="mt-3 text-2xl font-heading font-bold text-white">10-minute AFK spin wheel</h2>
      <p className="mt-3 text-sm leading-7 text-muted">The AFK Place adds a 10-minute spin wheel with Lucky Spin rewards. Enter the AFK Place and check the wheel’s timer, rewards and instructions in-game.</p>
      <p className="mt-3 text-sm leading-7 text-muted">Check your wheel result before adding Lucky Spins to your budget.</p>
      <a href={update100SourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official AFK wheel announcement</a>
    </section>
    <section id="moon-cloud-ball" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 99 · Season 21</p>
      <h2 className="mt-3 text-2xl font-heading font-bold text-white">Moon Cloud Ball: {season21Rewards.afkBall.chance}</h2>
      <p className="mt-3 text-sm leading-7 text-muted">The {season21Rewards.afkBall.name} is listed for {season21Rewards.afkBall.mode} at {season21Rewards.afkBall.chance}. This is the ball’s announced chance, not the Lucky Spin wheel’s reward chance.</p>
      <a href={update99SourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official Moon Cloud Ball announcement</a>
    </section>
    <section className="mt-5 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">Wheel rewards, handouts and codes</h2>
      <p className="mt-3 text-sm leading-7 text-muted">The AFK wheel is separate from update-day spin handouts and code redemption. The December 12 handout has ended; it was extended by one hour after a Roblox outage.</p>
      <p className="mt-3 text-sm leading-7 text-muted">The 2× Lucky rates apply when rolling for Secrets. Check the AFK wheel’s own reward list.</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
        <Link href="/codes" className="text-accent-teal underline underline-offset-4">Find codes and redemption steps</Link>
        <Link href="/guides/player-cards#season-21" className="text-accent-teal underline underline-offset-4">Find Season 21 player cards</Link>
        <Link href="/updates/update-100#spin-handout" className="text-accent-teal underline underline-offset-4">Read the handout update</Link>
      </div>
    </section>
  </div>;
}
