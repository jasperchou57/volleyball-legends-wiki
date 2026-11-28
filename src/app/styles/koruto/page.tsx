import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { korutoEndsAt, korutoMechanic, korutoConstraint, update98SourceUrl } from "@/data/update-98";
import { StyleReturnStatus } from "@/components/volleyball/StyleReturnStatus";

export const metadata: Metadata = {
  title: "Koruto in Volleyball Legends: DRAW Guide",
  description: "Learn Koruto’s official Update 98 mechanics in Volleyball Legends: load rounds, use Special in midair to DRAW, compare 3- and 6-round shots, and check availability.",
  alternates: { canonical: "/styles/koruto" },
};

const sectionClass = "mt-8 scroll-mt-44 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8";
const steps = [
  { title: "Load rounds", body: "Ground defensive actions, jump sets, spikes and serves load rounds into Koruto’s revolver." },
  { title: "DRAW in midair", body: "Load 3 rounds, then press Special while airborne to DRAW. Check the Special input for your device in the game’s controls." },
  { title: "Consider the distance", body: "Aiming farther reduces accuracy." },
];

export default function KorutoPage() {
  return <div className="container mx-auto max-w-5xl px-4 py-10">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
      <Link href="/" className="hover:text-white">Home</Link><ChevronRight aria-hidden="true" className="h-4 w-4" />
      <Link href="/styles" className="hover:text-white">Styles</Link><ChevronRight aria-hidden="true" className="h-4 w-4" />
      <span aria-current="page" className="text-white">Koruto</span>
    </nav>
    <header className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Secret style · Official Update 98</p>
      <h1 className="mt-3 text-4xl font-heading font-black text-white md:text-5xl">Volleyball Legends Koruto Guide</h1>
      <p className="mt-4 text-base leading-7 text-muted">{korutoMechanic}</p>
      <div className="mt-5 rounded-2xl border border-accent-orange/25 bg-accent-orange/10 p-4 text-sm leading-7 text-slate-100">
        <StyleReturnStatus endsAt={korutoEndsAt} recordedEnded={false} debut fallback="Announced end: December 12, 2026 at 11:30 AM ET." />
        <p className="mt-1 text-muted">Confirm Koruto is in the Style pool and check the slot you will reroll.</p>
      </div>
      <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-accent-teal">
        <a href="#draw" className="underline underline-offset-4">How to use DRAW</a>
        <a href="#shots" className="underline underline-offset-4">3 vs. 6 rounds</a>
      </nav>
    </header>
    <section id="draw" className={sectionClass}>
      <h2 className="text-2xl font-heading font-bold text-white">How to use Koruto’s DRAW</h2>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">{steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-white/10 bg-background/65 p-5">
        <span aria-hidden="true" className="text-sm font-bold text-accent-teal">{index + 1}</span>
        <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
      </li>)}</ol>
    </section>
    <section id="shots" className={sectionClass}>
      <h2 className="text-2xl font-heading font-bold text-white">3-round vs. 6-round shots</h2>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-left text-sm"><thead className="bg-background/70 text-slate-200"><tr><th className="p-4">Loaded rounds</th><th className="p-4">Announced behavior</th></tr></thead>
          <tbody className="divide-y divide-white/10 text-muted"><tr><th className="p-4 font-semibold text-white">3 rounds</th><td className="p-4">A slow shot.</td></tr><tr><th className="p-4 font-semibold text-white">Full 6 rounds</th><td className="p-4">Fires faster than a normal spike.</td></tr></tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-7 text-muted">{korutoConstraint}</p>
    </section>
    <section className={sectionClass}>
      <h2 className="text-2xl font-heading font-bold text-white">Compare and plan before rolling</h2>
      <p className="mt-3 text-sm leading-7 text-muted">The spin calculator estimates your chance of any Secret, not Koruto specifically.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/tools/style-compare?a=koruto" className="rounded-full bg-accent-teal px-5 py-3 text-sm font-semibold text-background">Compare Koruto</Link>
        <Link href="/tools/reroll-advisor?target=koruto" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white">Check reroll advice</Link>
        <Link href="/tier-list/styles" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white">View style tier list</Link>
      </div>
      <a href={update98SourceUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update 98 announcement</a>
    </section>
  </div>;
}
