import { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ChevronRight, CircleAlert } from "lucide-react";
import { availabilityEvents, latestGameUpdate, featuredStyles, getLatestAvailability } from "@/data/volleyball";
import { christmasReturns, update101AbilityPoolChange } from "@/data/update-101";
import { getStyleRollStatus, rerollStyles } from "@/lib/volleyball/style-roll-status";
import { ChristmasStyleRotation, StyleReturnStatus } from "@/components/volleyball/StyleReturnStatus";

export const metadata: Metadata = {
  title: "Volleyball Legends Style Return Dates",
  description: "Documented Volleyball Legends style and ability return history. Future return dates are marked not announced until official channels confirm them.",
  alternates: { canonical: "/style-return-dates" },
};

function subjectLink(subjectType: "Style" | "Ability", slug: string) {
  if (subjectType === "Style" && slug === "kazana") return "/tools/style-compare?a=kazana";
  return `/${subjectType === "Style" ? "styles" : "abilities"}/${slug}`;
}

function subjectName(subjectType: "Style" | "Ability", slug: string) {
  if (subjectType === "Style") return featuredStyles.find((style) => style.slug === slug)?.name ?? rerollStyles.find(style => style.slug === slug)?.name ?? slug;
  return slug === "lead-feet" ? "Lead Feet" : slug;
}

function returnNote(updateNumber: number, fallback: string) {
  const notes: Record<number, string> = {
    95: "The original November 7–14 window was extended by Update 96 to November 21 at 11:30 AM ET.",
    94: "Timeskip Okazu’s Update 94 return ended November 14, 2026 at 11:30 AM ET.",
    93: "Kijo’s Update 93 return ended November 7, 2026 at 11:30 AM ET.",
    90: "Jinko returned with Update 90 alongside five Mastery reward levels.",
    80: "Hidari returned in Update 80.",
    76: "Encho returned after its original Update 63 window.",
    75: "Kijo returned with profile inspect and spectating.",
    72: "Feiko returned in Update 72.",
    69: "Lead Feet returned with the Ricochet 2v2 update.",
  };
  return notes[updateNumber] ?? fallback;
}

export default function StyleReturnDatesPage() {
  const newestFirst = [...availabilityEvents].sort((a, b) => b.updateNumber - a.updateNumber);
  const latestReports = newestFirst.filter(event =>
    event.sourceTier === "Official" && event.subjectSlug !== "kazana" &&
    getLatestAvailability(event.subjectType, event.subjectSlug) === event &&
    (event.endsAt || event.updateNumber === latestGameUpdate.updateNumber)
  );
  const rikuStatus = getStyleRollStatus("riku", null);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="transition-colors hover:text-white">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">Return Dates</span>
      </div>

      <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-orange/20 bg-accent-orange/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
          <CalendarDays className="h-4 w-4" />
          Limited styles
        </div>
        <h1 className="mt-4 text-4xl font-heading font-black text-white md:text-5xl">Volleyball Legends Return Dates</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted md:text-lg">
          Check announced release and return windows. Confirm the current Style pool in-game before spending spins.
        </p>
        <p className="mt-3 text-sm text-muted">Last updated: {christmasReturns.updated}</p>
      </section>

      <section id="christmas-returns" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/20 bg-accent-teal/10 p-6">
        <div className="flex items-start gap-3">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent-teal" />
          <div>
            <h2 className="text-2xl font-heading font-bold text-white">Latest availability</h2>
            <div className="my-4 border-b border-white/10 pb-4">
              <ChristmasStyleRotation showDatesLink={false} />
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a href={christmasReturns.kazanaSource} target="_blank" rel="noreferrer" className="underline underline-offset-4">Kazana announcement</a>
                <a href={christmasReturns.christmasDaySource} target="_blank" rel="noreferrer" className="underline underline-offset-4">Christmas Day announcement</a>
              </div>
            </div>
            {latestReports.length ? latestReports.map((event) => (
              <p key={`${event.subjectType}-${event.subjectSlug}`} className="mt-2 text-sm leading-6 text-slate-100">
                <Link href={subjectLink(event.subjectType, event.subjectSlug)} className="font-semibold underline decoration-accent-teal/50 underline-offset-4">
                  {subjectName(event.subjectType, event.subjectSlug)}
                </Link>
                {" · "}
                {event.endsAt ? (
                  <StyleReturnStatus
                    endsAt={event.endsAt}
                    debut={event.debut}
                    recordedEnded={event.status === "Not currently available"}
                    fallback={event.window + "."}
                  />
                ) : event.window + "."}
              </p>
            )) : <p className="mt-2 text-sm text-slate-100">Browse earlier returns in the history below.</p>}
            {rikuStatus && (
              <p className="mt-2 text-sm leading-6 text-slate-100">
                <Link href="/styles/riku" className="font-semibold underline decoration-accent-teal/50 underline-offset-4">Riku</Link>
                {" · "}{rikuStatus.text}
              </p>
            )}

          </div>
        </div>
      </section>

      <section className="mt-8 rounded-[2rem] border border-border bg-surface/80 p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-heading font-bold text-white">Release and return history</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Browse return windows from newest to oldest.</p>
          </div>
          <Link href="/next-update" className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/25">Track the next update</Link>
        </div>
        <div className="mt-6 space-y-3">
          {newestFirst.map((event) => (
            <article key={`${event.subjectType}-${event.subjectSlug}-${event.updateNumber}`} className="rounded-3xl border border-white/10 bg-background/65 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Update {event.updateNumber} · {event.subjectType}</p>
              <h3 className="mt-2 text-xl font-heading font-bold text-white">
                <Link href={subjectLink(event.subjectType, event.subjectSlug)} className="transition hover:text-accent-teal">{event.label}</Link>
              </h3>
              <p className="mt-3 text-sm font-semibold text-slate-100">{event.window}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{returnNote(event.updateNumber, event.note)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-[2rem] border border-border bg-surface/80 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">When did TSH and TSK leave?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">The Christmas returns for <Link href="/styles/timeskip-hinto" className="text-accent-teal underline">Timeskip Hinto</Link> and <Link href="/styles/timeskip-kyamo" className="text-accent-teal underline">Timeskip Kyamo</Link> ended December 23, 2026 at 11:30 AM ET.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When is Lead Feet in the Ability pool?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">{update101AbilityPoolChange} <Link href="/abilities/lead-feet#ability-pool" className="text-accent-teal underline">Lead Feet guide</Link></p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">Where can I check upcoming returns?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">STYLOTRON in the lobby shows returning styles, the next-return countdown and hints. Check it for the latest rotation.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When did Feiko’s return end?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Feiko’s announced Update 99 return ended December 19, 2026 at 11:30 AM ET. <Link href="/styles/feiko" className="text-accent-teal underline">Read the Feiko guide</Link> and check the current Style pool before rolling.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When did Koruto’s announced window end?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Koruto’s announced Update 98 window ended December 12, 2026 at 11:30 AM ET. <Link href="/styles/koruto" className="text-accent-teal underline">Read the Koruto guide</Link> for his DRAW mechanics.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When does Yogan’s return end?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Yogan’s announced Update 97 return window ended December 5, 2026 at 11:30 AM ET.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When does the Twins’ return end?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Update 96 set the announced deadline for the Twins’ return at November 21, 2026 at 11:30 AM ET.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When does Timeskip Okazu’s return end?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">TSO’s announced Update 94 return ended November 14, 2026 at 11:30 AM ET.</p>
        <h2 className="mt-6 text-2xl font-heading font-bold text-white">When did Kijo’s last return end?</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Kijo’s announced return ended November 7, 2026 at 11:30 AM ET. A new return date has not been announced. Earlier returns remain listed as history.</p>
      </section>
    </div>
  );
}
