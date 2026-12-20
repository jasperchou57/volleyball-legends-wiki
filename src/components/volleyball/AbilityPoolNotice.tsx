import Link from "next/link";
import { update101AbilityNotices, update101HotfixNotice, update101HotfixSourceUrl, update101SourceUrl } from "@/data/update-101";

export function AbilityPoolNotice({ slug }: { slug: string }) {
  const notice = update101AbilityNotices[slug];
  if (!notice) return null;
  return <section className="mt-6 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
    <h2 className="text-2xl font-heading font-bold text-white">Update 101 Ability pool change</h2>
    <p className="mt-3 text-sm leading-7 text-slate-200">{notice}</p>
    <p className="mt-2 text-sm leading-6 text-muted">No exact January 9 closing time was announced. Secret pity guarantees the rarity, not Lead Feet.</p>
    <a href={update101SourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent-teal underline underline-offset-4">Official pool announcement</a>
    <div className="mt-5 border-t border-white/10 pt-5">
      <h3 className="font-semibold text-white">Affected Mag Pull rolls</h3>
      <p className="mt-2 text-sm leading-7 text-muted">{update101HotfixNotice}</p>
      <a href={update101HotfixSourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent-teal underline underline-offset-4">Official Hotfix 101.1.0</a>
    </div>
    <Link href="/tools/spin-budget" className="mt-5 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">Estimate Secret-rarity odds</Link>
  </section>;
}
