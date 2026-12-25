"use client";

import Link from "next/link";
import { christmasReturnPhase, christmasReturns } from "@/data/update-101";
import { getReturnWindowStatus } from "@/lib/volleyball/return-window";
import { useCurrentTime } from "./useCurrentTime";

export function StyleReturnStatus({ endsAt, recordedEnded, fallback, debut = false }: {
  endsAt: string;
  recordedEnded: boolean;
  fallback: string;
  debut?: boolean;
}) {
  const now = useCurrentTime();
  return <span aria-live="polite">{getReturnWindowStatus(endsAt, now, recordedEnded, debut)?.text ?? fallback}</span>;
}

export function ChristmasStyleNotice({ slug }: { slug: "akari" | "jinko" }) {
  const phase = christmasReturnPhase(useCurrentTime());
  return <section id="christmas-return" className="mt-5 scroll-mt-40 rounded-2xl border border-accent-teal/30 bg-accent-teal/10 p-4">
    <h2 className="font-semibold text-white">Christmas return · 24 hours</h2>
    <p className="mt-2 text-sm leading-6 text-slate-200" aria-live="polite">
      {phase === "ended" ? "Akari and Jinko’s return ended December 26 at 11:30 AM ET." : christmasReturns.nextWindow}
    </p>
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-accent-teal">
      {phase === "christmas-day"
        ? <Link href={`/tools/reroll-advisor?target=${slug}`}>Plan {slug === "akari" ? "Akari" : "Jinko"} rolls</Link>
        : <Link href="/style-return-dates#christmas-returns">Check return dates</Link>}
      <Link href="/tools/style-compare?a=akari&b=jinko">Compare Akari and Jinko</Link>
      <a href={christmasReturns.revealSource} target="_blank" rel="noreferrer">Official announcement</a>
    </div>
  </section>;
}

export function ChristmasStyleRotation({ showDatesLink = true }: { showDatesLink?: boolean }) {
  const phase = christmasReturnPhase(useCurrentTime());
  const isKazana = phase === "kazana";
  const title = isKazana ? "Kazana’s 48-hour return"
    : phase === "christmas-day" ? "Akari & Jinko · 24 hours"
    : phase === "ended" ? "Christmas return history" : "Christmas Style returns";
  const linkClass = "text-accent-teal underline underline-offset-4";

  return <div>
    <div aria-live="polite">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-200">
        {isKazana ? <>Kazana leaves <time dateTime={christmasReturns.kazanaEndsAt}>December 25 at 11:30 AM ET</time>. Akari and Jinko return then for 24 hours.</>
          : phase === "christmas-day" ? <>Both Styles leave the pool on <time dateTime={christmasReturns.christmasDayEndsAt}>December 26 at 11:30 AM ET</time>. Check STYLOTRON in the lobby before rolling.</>
          : phase === "ended" ? "Kazana’s return ended December 25. Akari and Jinko’s return ended December 26 at 11:30 AM ET. Check STYLOTRON for the next return."
          : <>Kazana · {christmasReturns.kazanaWindow}. {christmasReturns.nextWindow}</>}
      </p>
    </div>
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
      {isKazana && <Link href="/tools/reroll-advisor?target=kazana" className={linkClass}>Plan Kazana rolls</Link>}
      {phase === "christmas-day" && <>
        <Link href="/tools/reroll-advisor?target=akari" className={linkClass}>Plan Akari rolls</Link>
        <Link href="/tools/reroll-advisor?target=jinko" className={linkClass}>Plan Jinko rolls</Link>
      </>}
      {showDatesLink
        ? <Link href="/style-return-dates#christmas-returns" className={linkClass}>Return dates</Link>
        : <Link href="/tools/style-compare?a=akari&b=jinko" className={linkClass}>Compare Akari and Jinko</Link>}
    </div>
  </div>;
}
