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

export function ChristmasStyleRotation({ showDatesLink = true }: { showDatesLink?: boolean }) {
  const phase = christmasReturnPhase(useCurrentTime());
  const isKazana = phase === "kazana";
  const title = isKazana ? "Kazana’s 48-hour return"
    : phase === "christmas-day" ? "Christmas Day Style return"
    : phase === "ended" ? "Christmas return history" : "Christmas Style returns";
  const linkClass = "text-accent-teal underline underline-offset-4";

  return <div>
    <div aria-live="polite">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-200">
        {isKazana ? <>Kazana leaves <time dateTime={christmasReturns.kazanaEndsAt}>December 25 at 11:30 AM ET</time>. Another Style returns then for 24 hours.</>
          : phase === "christmas-day" ? <>Kazana’s return has ended. Check STYLOTRON in the lobby to see who’s back until <time dateTime={christmasReturns.christmasDayEndsAt}>December 26 at 11:30 AM ET</time>.</>
          : phase === "ended" ? "Kazana’s return ended December 25. The 24-hour return ended December 26. Check STYLOTRON for the next return."
          : <>Kazana · {christmasReturns.kazanaWindow}. {christmasReturns.nextWindow}</>}
      </p>
    </div>
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
      {isKazana && <Link href="/tools/reroll-advisor?target=kazana" className={linkClass}>Plan Kazana rolls</Link>}
      {showDatesLink
        ? <Link href="/style-return-dates#christmas-returns" className={linkClass}>Return dates</Link>
        : <Link href="/tools/style-compare?a=kazana" className={linkClass}>Compare Kazana</Link>}
    </div>
  </div>;
}
