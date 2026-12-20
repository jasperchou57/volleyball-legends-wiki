import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StyleReturnStatus } from "@/components/volleyball/StyleReturnStatus";
import { SecretEventSchedule } from "@/components/volleyball/SecretEventSchedule";
import { update100SourceUrl } from "@/data/update-100";
import { christmasStyleEndsAt, update101SourceUrl } from "@/data/update-101";

export const metadata: Metadata = {
  title: "Timeskip Hinto (TSH) Guide: Return & Masteries",
  description: "Check Timeskip Hinto’s Update 101 Christmas return in Volleyball Legends, plan Lucky Style Spins and find his Mastery requirements in-game.",
  alternates: { canonical: "/styles/timeskip-hinto" },
};

export default function TimeskipHintoGuidePage() {
  return <div className="container mx-auto max-w-5xl px-4 py-10">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
      <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" />
      <Link href="/styles" className="hover:text-white">Styles</Link><ChevronRight className="h-4 w-4" aria-hidden="true" />
      <span className="text-white">Timeskip Hinto</span>
    </nav>
    <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 101</p>
      <h1 className="mt-3 text-4xl font-heading font-black text-white md:text-5xl">Timeskip Hinto (TSH) Guide</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted md:text-lg">TSH returns alongside Timeskip Kyamo with a Christmas nametag until December 23, 2026 at 11:30 AM ET. Check the Style pool before spending Lucky Style Spins.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/tools/reroll-advisor?target=timeskip-hinto" className="inline-flex min-h-11 items-center rounded-full bg-accent-teal px-5 py-3 text-sm font-bold text-background">Plan TSH rolls</Link>
        <Link href="/tools/style-compare?a=timeskip-hinto" className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white">Compare TSH</Link>
      </div>
    </section>
    <section id="return" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">TSH return window</h2>
      <p className="mt-3 text-sm leading-7 text-slate-200"><StyleReturnStatus endsAt={christmasStyleEndsAt} recordedEnded={false} fallback="Check the in-game Style pool for TSH." /></p>
      <p className="mt-3 text-sm leading-7 text-muted">More styles will return over Christmas; check STYLOTRON in the lobby for the next return. This deadline is for TSH; follow the Mastery requirements shown in-game.</p>
      <Link href="/style-return-dates" className="mt-4 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">See all return dates</Link>
    </section>
    <section id="rolling" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">Before rolling for TSH</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-muted">
        <li>Confirm TSH is in the current Style pool.</li>
        <li>Check your selected slot and protect any style you want to keep.</li>
        <li>Set a Lucky Style Spin budget. Secret pity guarantees the rarity, not TSH.</li>
      </ol>
      <div className="mt-5 rounded-2xl border border-white/10 bg-background/60 p-4"><SecretEventSchedule /></div>
      <p className="mt-3 text-sm leading-7 text-muted">During the announced 2× window, the chance of rolling a Secret Style is 1%, with 100-spin Secret pity. Outside it, the baseline is 0.5% and 200 spins.</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
        <Link href="/guides/style-ability-slots" className="text-accent-teal underline underline-offset-4">Check slot prices and limits</Link>
        <Link href="/guides/pity-system" className="text-accent-teal underline underline-offset-4">Understand Secret pity</Link>
      </div>
    </section>
    <section id="masteries" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
      <h2 className="text-2xl font-heading font-bold text-white">TSH Masteries</h2>
      <p className="mt-3 text-sm leading-7 text-muted">TSH’s Masteries were announced in Update 100. Check his current tasks and rewards in-game before choosing what to work toward.</p>
    </section>
    <div className="mt-6 flex flex-wrap gap-5"><a href={update101SourceUrl} target="_blank" rel="noreferrer" className="text-sm text-accent-teal underline underline-offset-4">Official Update 101 announcement</a>
    <a href={update100SourceUrl} target="_blank" rel="noreferrer" className="text-sm text-accent-teal underline underline-offset-4">Update 100 Masteries announcement</a></div>
  </div>;
}
