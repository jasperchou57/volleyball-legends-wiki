"use client";

import { CodeCopyButton } from "@/app/codes/CodeCopyButton";
import { christmasCodes, christmasCodeStatus } from "@/data/codes-automation";
import { useCurrentTime } from "./useCurrentTime";

export function ChristmasCodes({ archive = false }: { archive?: boolean }) {
  const now = useCurrentTime();
  const entries = christmasCodes.filter(entry => (christmasCodeStatus(entry.endsAt, now) === "expired") === archive);
  const link = "text-accent-teal underline underline-offset-4";

  return <section id="christmas-codes" className="mt-5 min-w-0 scroll-mt-40 rounded-2xl border border-accent-teal/25 bg-accent-teal/5 p-4">
    <h3 className="font-bold text-white">{archive ? "Expired Christmas codes" : "Limited-time Christmas codes"}</h3>
    {entries.map(entry => (
      <div key={entry.code} className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
        <div className="min-w-0">
          <code className="break-all font-bold text-white">{entry.code}</code>
          <p className="mt-1 text-sm text-slate-200">{entry.reward}</p>
          <p className="mt-1 text-xs leading-5 text-muted">
            {archive ? "Expired" : "Deadline"} <time dateTime={entry.endsAt}>{entry.deadline}</time>
            {" · "}<a href={entry.source} target="_blank" rel="noreferrer" className={link}>Announcement</a>
          </p>
        </div>
        {!archive && christmasCodeStatus(entry.endsAt, now) === "available" && <CodeCopyButton code={entry.code} />}
      </div>
    ))}
    {!archive && entries.length < christmasCodes.length && <p className="mt-2 text-sm text-muted">{!entries.length && "These Christmas codes have expired. "}<a className={link} href="/codes/expired#christmas-codes">See expired codes</a></p>}
    {archive && <div className="mt-3 space-y-3 break-words text-sm leading-6 text-slate-200">
      <p><code className="break-all">YOU_ALREADY_GOT_25_LUCKY_SPINS</code> · <a className={link} href="https://discord.com/channels/1328110081136398427/1358889836098093180/1586061747822002299" target="_blank" rel="noreferrer">Expiry announcement</a></p>
      <p><a className={link} href="https://discord.com/channels/1328110081136398427/1329880549313089567" target="_blank" rel="noreferrer">December 25 sneak peeks</a></p>
      <ul className="space-y-1 break-all font-mono">
        {["FREE_EXTRA_PREMIERE_SPINS", "KEEP_ON_SPINNING", "PLEASE_GIMME_AKARI", "ABILITY_SPINS_2026", "ABILITY_LUCK_2026"].map(code => <li key={code}>{code}</li>)}
      </ul>
    </div>}
  </section>;
}
