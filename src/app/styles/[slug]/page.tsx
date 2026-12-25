import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { jinkoMasteryRewards, abilities, currentGameState, featuredStyles, getAvailabilityHistory, getStyle, pageFreshness } from "@/data/volleyball";
import { update101AbilityNotices, update101SourceUrl } from "@/data/update-101";
import { NextStepPanel } from "@/components/volleyball/NextStepPanel";
import { FocusedStyleGuide } from "@/components/volleyball/FocusedStyleGuide";
import { TimeskipOkazuGuide } from "@/components/volleyball/TimeskipOkazuGuide";
import { KijoGuide } from "@/components/volleyball/KijoGuide";
import { getStyleReview, styleRatingLabel } from "@/data/style-reviews";
import { RadarChart } from "@/components/volleyball/RadarChart";
import { ChristmasStyleNotice, StyleReturnStatus } from "@/components/volleyball/StyleReturnStatus";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...featuredStyles.map((style) => ({ slug: style.slug })), { slug: "kosumi" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const style = getStyle(slug);

  if (!style) {
    return {};
  }

  return {
    title: style.slug === "timeskip-okazu" ? "Timeskip Okazu (TSO) Guide: Anger & Border Set" : `${style.name} Style Guide & Stats`,
    description: style.slug === "timeskip-okazu"
      ? "Learn Timeskip Okazu’s Update 94 rework in Volleyball Legends: Anger, Rainbow Serves, Border Set and the return ending November 14, 2026."
      : style.slug === "kijo"
      ? "Learn Kijo’s Super Tilt in Volleyball Legends, compare community stats, and check the Update 93 return that ended November 7, 2026 at 11:30 AM ET."
      : style.slug === "feiko"
      ? "Learn Feiko’s Stop Set and Dump Set in Volleyball Legends, explore community-reported stats, and find practice tips and past return details."
      : style.slug === "jinko"
      ? "Explore Jinko in Volleyball Legends: curve mechanics, community-reported stats, five Mastery reward levels, and the December 25–26 Christmas return."
      : `${style.name} in Volleyball Legends: current availability history, rarity, role, community snapshot, and best ability pairings.`,
    alternates: { canonical: `/styles/${style.slug}` },
  };
}

function getStrengthLines(slug: string) {
  const style = getStyle(slug);
  if (!style) return [];
  const review = getStyleReview(slug);
  if (review) return [review.reason];

  const lines: string[] = [];

  if (style.scores.offense >= 8) lines.push("Strong point-ending pressure when the set quality is good.");
  if (style.scores.control >= 8) lines.push("More forgiving than average when you need to shape the ball or stabilize awkward contacts.");
  if (style.scores.defense >= 8) lines.push("Reliable in longer rallies and much better than average at preventing easy points.");
  if (style.scores.mobility >= 8) lines.push("Can cover more of the court than most styles, which raises its value in broken plays.");
  if (style.role === "Setter") lines.push("Fits players who care about tempo, readability, and enabling teammates instead of only finishing points.");
  if (style.role === "Spiker") lines.push("Fits players who want a clearer front-row identity and more ways to convert good sets into points.");
  if (style.role === "Libero") lines.push("Fits players who enjoy receiving attacks and keeping rallies alive.");

  return lines.slice(0, 4);
}

function getWatchoutLines(slug: string) {
  const style = getStyle(slug);
  if (!style) return [];
  const review = getStyleReview(slug);
  if (review) return [review.limitation];

  const lines: string[] = [];

  if (style.scores.difficulty >= 8) lines.push("Practice the timing before using this style in competitive matches.");
  if (style.scores.defense <= 4) lines.push("You will feel exposed in longer rallies if your team cannot end points quickly.");
  if (style.scores.control <= 4) lines.push("It is easier to overcommit with this style because it gives you fewer safe adjustments once the play breaks down.");
  if (style.scores.mobility <= 4) lines.push("Positioning mistakes hurt more because the recovery tools are limited.");
  if (style.role === "Setter") lines.push("Coordinate your set timing with your teammates so they can reach the ball.");
  if (style.role === "Spiker") lines.push("Watch the opposing block and adjust your spike direction.");

  return lines.slice(0, 4);
}

export default async function StyleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const style = getStyle(slug);

  if (!style) {
    notFound();
  }

  if (style.slug === "timeskip-okazu") return <TimeskipOkazuGuide />;
  if (style.slug === "kijo") return <KijoGuide />;
  if (style.slug === "feiko" || style.slug === "jinko") return <FocusedStyleGuide slug={style.slug} />;

  const linkedAbilities = style.bestAbilities
    .map((slug) => abilities.find((ability) => ability.slug === slug))
    .filter(Boolean);
  const similarStyles = featuredStyles
    .filter((entry) => entry.slug !== style.slug && (entry.role === style.role || entry.bestRoles.some((role) => style.bestRoles.includes(role))))
    .slice(0, 3);
  const strengths = getStrengthLines(style.slug);
  const watchouts = style.slug === "jinko"
    ? ["Curve placement takes practice with directional inputs and timing.", "Low mobility makes positioning especially important.", "Watch the opposing block before choosing your spike direction."]
    : getWatchoutLines(style.slug);
  const availabilityHistory = getAvailabilityHistory("Style", style.slug);
  const latestReturn = availabilityHistory[0];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/styles" className="hover:text-white transition-colors">Styles</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">{style.name}</span>
      </div>

      <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-white/10 bg-background/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted">
              {style.rarity} · {style.role} · {styleRatingLabel(style.slug, style.communityTier)}
            </div>
            <h1 className="mt-4 text-4xl font-heading font-black text-white md:text-5xl">
              {style.name} Style Guide & Community Stats
            </h1>
            <p className="mt-4 text-base leading-7 text-muted md:text-lg">
              {style.summary}
            </p>
          </div>
          {style.slug === "jinko" ? <div className="rounded-3xl border border-accent-teal/20 bg-accent-teal/10 px-4 py-3 text-sm text-slate-100"><p className="font-semibold text-accent-teal">October 3–17, 2026</p><p className="mt-2">Jinko’s announced Update 90 return window was October 3–17, 2026.</p></div> : <div className="rounded-3xl border border-accent-teal/20 bg-accent-teal/10 px-4 py-3 text-sm text-slate-100">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-teal">{style.slug === "yogan" ? "Stats & playstyle" : "Information source"}</p>
            <p className="mt-1 font-semibold">{style.sourceTier}</p>
            <p className="mt-3 text-xs text-slate-300">Earlier scores: {pageFreshness.tierListLastUpdated}</p>
          </div>}
        </div>
        {(style.slug === "kosumi" || style.slug === "kyoshin") && <p className="mt-4 text-sm leading-7 text-muted">Kosumi is the former name of Kyoshin. Both names refer to the same Legendary receiver. <Link href="/styles/kyoshin" className="text-accent-teal underline">View Kyoshin</Link>.</p>}
        {style.slug === "twins" && <p className="mt-4 text-sm leading-7 text-muted">Akuto focuses on serving and setting; Okuro focuses on spiking and blocking. Their attributes change when you switch forms.</p>}
        {style.slug === "sagafura" && <p className="mt-4 text-sm leading-7 text-muted">This style is now named Sazuroku; Sagafura is its former name.</p>}
        {getStyleReview(style.slug) && <p className="mt-4 text-sm leading-7 text-muted">Site rating reviewed November 8, 2026. See strengths and limitations below.</p>}
      </section>

      {style.slug === "akari" && <ChristmasStyleNotice slug="akari" />}
      {(style.slug === "twins" || style.slug === "yogan" || style.slug === "timeskip-kyamo") && <section className="mt-8 rounded-[2rem] border border-accent-teal/20 bg-accent-teal/10 p-6">
        {(style.slug === "yogan" || style.slug === "timeskip-kyamo") && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-teal">Official · Update {style.slug === "timeskip-kyamo" ? "101" : "97"}</p>}
        <h2 className="text-2xl font-heading font-bold text-white">{style.name} return status</h2>
        <p className="mt-3 text-sm leading-7 text-slate-100">
          {latestReturn?.sourceTier === "Official" && latestReturn.endsAt ? (
            <StyleReturnStatus
              endsAt={latestReturn.endsAt}
              recordedEnded={latestReturn.status === "Not currently available"}
              fallback={style.availability}
            />
          ) : style.availability}
        </p>
        <Link href={style.slug === "timeskip-kyamo" ? "/updates/update-101" : style.slug === "yogan" ? "/updates/update-97" : "/updates/update-96"} className="mt-4 inline-block text-accent-teal underline">Read Update {style.slug === "timeskip-kyamo" ? "101" : style.slug === "yogan" ? "97" : "96"} notes</Link>
        {style.slug === "timeskip-kyamo" && <>
          <p className="mt-3 text-sm leading-7 text-muted">Check STYLOTRON in the lobby for upcoming returns.</p>
          <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
            <Link href="/style-return-dates#christmas-returns" className="text-accent-teal underline underline-offset-4">Check return dates</Link>
            <Link href="/tools/style-compare?a=timeskip-kyamo&b=timeskip-hinto" className="text-accent-teal underline underline-offset-4">Compare TSK and TSH</Link>
            <a href={update101SourceUrl} target="_blank" rel="noreferrer" className="text-accent-teal underline underline-offset-4">Official return announcement</a>
          </div>
        </>}
        {style.slug === "yogan" && <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
          <Link href="/tools/reroll-advisor?target=yogan" className="text-accent-teal underline underline-offset-4">Plan spins for Yogan</Link>
          <Link href="/tools/style-compare?a=yogan" className="text-accent-teal underline underline-offset-4">Compare Yogan</Link>
        </div>}
      </section>}

      {style.slug === "jinko" && <section className="mt-8 rounded-[2rem] border border-accent-teal/20 bg-surface/80 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Jinko Mastery rewards</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Added in Update 90. Complete quests with Jinko to unlock these five reward levels.</p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full text-left text-sm"><thead className="bg-background/60 text-muted"><tr><th className="px-4 py-3">Level</th><th className="px-4 py-3">Reward</th></tr></thead><tbody className="divide-y divide-white/10">{jinkoMasteryRewards.map((reward, index) => <tr key={reward}><td className="px-4 py-4 font-semibold text-accent-teal">{index + 1}</td><td className="px-4 py-4 text-slate-200">{reward}</td></tr>)}</tbody></table></div>
        <Link href="/updates/update-90" className="mt-4 inline-block text-accent-teal underline">View Update 90 notes</Link>
      </section>}

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">{style.slug === "akari" ? "How Akari plays" : style.slug === "jinko" ? "How Jinko plays" : `${style.name}: last verified snapshot`}</h2>
            <p className="mt-4 text-sm leading-7 text-muted">{style.whyPlayersSearch}</p>
            <p className="mt-4 rounded-3xl border border-white/10 bg-background/65 p-4 text-sm leading-6 text-slate-200">
              <strong className="text-white">Signature mechanic:</strong> {style.signature}
            </p>
            {style.slug !== "jinko" && style.slug !== "twins" && style.slug !== "yogan" && style.slug !== "timeskip-kyamo" && style.slug !== "akari" && <p className="mt-4 text-sm leading-6 text-muted">
              <strong className="text-white">Last verified availability (Update {currentGameState.updateNumber}):</strong> {style.availability}
            </p>}
            {style.slug !== "jinko" && style.slug !== "akari" && !getStyleReview(style.slug) && currentGameState.reviewNote && <p className="mt-4 rounded-3xl border border-accent-gold/20 bg-accent-gold/10 p-4 text-sm leading-6 text-slate-200">{currentGameState.reviewNote}</p>}
          </div>

          {availabilityHistory.length > 0 && <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-heading font-bold text-white">Release and return history</h2>
                {style.slug !== "jinko" && <p className="mt-2 text-sm leading-6 text-muted">Past return dates do not guarantee the next return.</p>}
              </div>
              <Link href="/style-return-dates" className="text-sm font-semibold text-accent-teal hover:text-white">All return dates</Link>
            </div>
            {availabilityHistory.length ? (
              <div className="mt-5 space-y-3">
                {availabilityHistory.map((event) => (
                  <div key={`${event.updateNumber}-${event.label}`} className="rounded-3xl border border-white/10 bg-background/65 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Update {event.updateNumber} · {event.sourceTier}</p>
                    <p className="mt-2 font-semibold text-white">{event.label}: {event.window}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{style.slug === "jinko" && event.updateNumber === 90 ? "Returned in Update 90 with five Mastery reward levels." : event.note}</p>
                  </div>
                ))}
              </div>
            ) : <p className="mt-5 rounded-3xl border border-white/10 bg-background/65 p-4 text-sm leading-6 text-muted">No dated return window is in this snapshot. This historical window does not confirm current availability.</p>}
          </div>}

          <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">Community snapshot</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Five-axis radar comparing {style.name}&rsquo;s offensive pressure, ball control, defense, mobility, and mechanical difficulty. These July 2026 community estimates may not reflect recent changes. They are not measured in-game attributes.
            </p>
            <div className="mt-5 grid gap-6 md:grid-cols-[1fr_1fr]">
              <div className="flex items-center justify-center">
                <RadarChart
                  axes={[
                    { label: "Offense", value: style.scores.offense },
                    { label: "Control", value: style.scores.control },
                    { label: "Defense", value: style.scores.defense },
                    { label: "Mobility", value: style.scores.mobility },
                    { label: "Difficulty", value: style.scores.difficulty },
                  ]}
                />
              </div>
              <div className="space-y-3">
                {Object.entries(style.scores).map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted">
                      <span>{label}</span>
                      <span className="text-white">{value}/10</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <div className="h-2 rounded-full bg-gradient-to-r from-accent-orange to-accent-teal" style={{ width: `${value * 10}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">Best ability pairings</h2>
            <div className="mt-5 space-y-3">
              {linkedAbilities.map((ability) => (
                <Link
                  key={ability!.slug}
                  href={`/abilities/${ability!.slug}`}
                  className="block rounded-3xl border border-white/10 bg-background/65 p-4 transition hover:border-white/20"
                >
                  <p className="text-lg font-heading font-bold text-white">{ability!.name}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{ability!.summary}</p>
                  {update101AbilityNotices[ability!.slug] && <p className="mt-3 text-sm leading-6 text-accent-teal">{update101AbilityNotices[ability!.slug]}</p>}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">Where {style.name} feels strongest</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
              {strengths.map((line) => (
                <li key={line} className="rounded-2xl border border-white/10 bg-background/65 px-4 py-3">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {style.stats && (
            <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
              <h2 className="text-2xl font-heading font-bold text-white">Community stat sheet</h2>
              <p className="mt-3 text-xs leading-6 text-muted">{style.slug === "kyoshin" || style.slug === "kosumi" ? "Community-reported attributes, checked November 8, 2026. These values have not been independently measured in-game." : "Community estimates from July 2026; current in-game values may differ."}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {Object.entries(style.stats).map(([label, value]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-background/65 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
                    <p className="mt-2 text-2xl font-heading font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">What to watch out for</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
              {watchouts.map((line) => (
                <li key={line} className="rounded-2xl border border-white/10 bg-background/65 px-4 py-3">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
          <h2 className="text-2xl font-heading font-bold text-white">{style.name} FAQ</h2>
          <div className="mt-5 space-y-4">
            <details className="rounded-2xl border border-white/10 bg-background/65 p-4">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                Is {style.name} worth keeping?
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted">
                If you like the role profile and the mechanical demands fit your level, usually yes. The real decision is whether it solves the job you want better than your current style.
              </p>
            </details>
            {availabilityHistory.length > 0 && <details className="rounded-2xl border border-white/10 bg-background/65 p-4">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                {style.slug === "jinko" ? "When does the Jinko return end?" : `What is the latest recorded return for ${style.name}?`}
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted">
                {style.slug === "timeskip-kyamo" ? "TSK’s Christmas return ended December 23, 2026 at 11:30 AM ET." : style.slug === "yogan" ? "Update 97 announces a two-week return ending December 5, 2026 at 11:30 AM ET. Check the return status above and confirm the Style pool in-game before rolling." : style.slug === "twins" ? "The Twins returned on November 7 after the community poll. Update 96 extended the announced window by one week." : style.slug === "akari" || style.slug === "jinko" ? style.availability : availabilityHistory.length ? `The latest documented window was ${availabilityHistory[0]?.window} in Update ${availabilityHistory[0]?.updateNumber}. This historical window does not confirm current availability.` : `No dated return is documented in this snapshot. This historical window does not confirm current availability.`}
              </p>
            </details>}
            <details className="rounded-2xl border border-white/10 bg-background/65 p-4">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                Who should use {style.name}?
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted">
                {style.whyPlayersSearch}
              </p>
            </details>
            <details className="rounded-2xl border border-white/10 bg-background/65 p-4">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                Is {style.name} official data on this site?
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted">
                {style.slug === "timeskip-kyamo" ? "The Christmas return deadline comes from the official Update 101 announcement. Mechanics, stats and ratings remain community information." : style.slug === "yogan" ? "The return deadline comes from the official Update 97 announcement. Playstyle notes, stats, and the tier rating remain older community information." : style.slug === "twins" ? "The extension comes from the official Update 96 announcement. Stats and tier ratings are older community estimates, not new ratings from this update." : style.slug === "akari" ? "The Christmas return dates come from the official announcement. Stats and tier ratings are community estimates." : <>No. This page is openly labeled as <strong className="text-white">{style.sourceTier}</strong> data. Treat the summary, stat sheet, and ranking notes as community-maintained unless the game itself publishes the same details in an official place.</>}
              </p>
            </details>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border bg-surface/80 p-6">
          <h2 className="text-2xl font-heading font-bold text-white">If you like {style.name}, try next</h2>
          <div className="mt-5 space-y-3">
            {similarStyles.map((entry) => (
              <Link
                key={entry.slug}
                href={`/styles/${entry.slug}`}
                className="block rounded-2xl border border-white/10 bg-background/65 p-4 transition hover:border-white/20"
              >
                <p className="text-lg font-heading font-bold text-white">{entry.name}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{entry.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NextStepPanel
        eyebrow="Next steps"
        title={`What to do after checking ${style.name}`}
        description={`Compare ${style.name} with your current style, explore ability pairings, and plan your spins.`}
        actions={[
          {
            href: style.slug === "akari" ? "/tools/style-compare?a=akari&b=jinko" : style.slug === "timeskip-kyamo" ? "/tools/style-compare?a=timeskip-kyamo&b=timeskip-hinto" : "/tools/style-compare",
            title: "Compare with another style",
            description: style.slug === "akari" ? "Compare Akari’s air dashes with Jinko’s curved shots." : style.slug === "timeskip-kyamo" ? "Compare TSK with another style’s role and community-reported mechanics." : style.slug === "jinko" ? "Compare roles, strengths, and stats side by side." : `Put ${style.name} next to your current pick and see whether the upgrade is real or just hype.`,
          },
          {
            href: linkedAbilities[0] ? `/abilities/${linkedAbilities[0]!.slug}` : "/abilities",
            title: linkedAbilities[0] ? `Open ${linkedAbilities[0]!.name}` : "Open ability pages",
            description: style.slug === "jinko" ? "Explore how this ability works with Jinko." : "Check the ability pairing before you decide the style alone is enough.",
          },
          {
            href: style.slug === "akari" ? "/style-return-dates#christmas-returns" : style.slug === "timeskip-kyamo" ? "/style-return-dates" : "/tools/reroll-advisor",
            title: style.slug === "akari" || style.slug === "timeskip-kyamo" ? "See return dates" : "Decide whether to reroll now",
            description: style.slug === "akari" ? "Check Akari’s return dates before spending spins." : style.slug === "timeskip-kyamo" ? "Find the latest returning Styles and their deadlines." : style.slug === "jinko" ? "Use your current style and spin budget to plan a reroll." : "Use your current tier, spin stack, and banner goal to make the next call.",
          },
        ]}
      />

      {style.slug !== "jinko" && style.slug !== "akari" && <p className="mt-8 text-xs leading-5 text-muted">
        {style.slug === "timeskip-kyamo" ? "The Update 101 return deadline is official. Mechanics, stats and ratings are older community records." : "Source policy: the page layout and role scores are site-maintained. Most style names, stat sheets, and banner timing notes on this page should be treated as community-confirmed rather than official developer-posted data."}
      </p>}
    </div>
  );
}
