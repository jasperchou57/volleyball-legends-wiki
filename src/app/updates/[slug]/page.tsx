import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { update100Sections, update99Sections, update98Sections, update97Sections, update96Sections, update95Sections, update94Sections, update93Sections, update92Sections, update91Sections, update90Sections, featuredStyles, getUpdate, latestGameUpdate, siteConfig, updates } from "@/data/volleyball";
import { christmasReturns, christmasReturnPosters, update101Sections, update101SourceUrl, update101HotfixSourceUrl, update101SectionIds, update101GuideLinks } from "@/data/update-101";
import { update99SourceUrl, update99SectionIds } from "@/data/update-99";
import { update100SourceUrl, update100HandoutSourceUrl, update100SectionIds, update100GuideLinks } from "@/data/update-100";
import { NextStepPanel } from "@/components/volleyball/NextStepPanel";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function ChristmasReturnPosters() {
  return (
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      {christmasReturnPosters.map((poster) => (
        <figure key={poster.src} className="min-w-0">
          <a
            href={poster.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size ${poster.name} poster`}
            className="block cursor-zoom-in overflow-hidden rounded-xl ring-1 ring-white/15 transition hover:ring-accent-teal"
          >
            <Image src={poster.src} alt={poster.alt} width={1921} height={1081} className="block h-auto w-full" />
          </a>
          <figcaption className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
              <h3 className="text-lg font-heading font-bold text-white">{poster.name}</h3>
              <span className="text-xs font-semibold text-accent-gold">{poster.duration}</span>
            </div>
            <p className="mt-1 text-sm leading-6 text-slate-200">{poster.dates}</p>
            <a href={poster.source} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-accent-teal underline underline-offset-4">
              {poster.source === christmasReturns.christmasDaySource ? "Original Christmas teaser" : "Kazana announcement"}
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return updates.map((update) => ({ slug: update.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const update = getUpdate(slug);

  if (!update) {
    return {};
  }

  return {
    title: update.title,
    description: update.summary,
    alternates: { canonical: `/updates/${update.slug}` },
  };
}

export default async function UpdateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const update = getUpdate(slug);

  if (!update) {
    notFound();
  }

  const officialSections = update.slug === "update-101" ? update101Sections : update.slug === "update-100" ? update100Sections : update.slug === "update-99" ? update99Sections : update.slug === "update-98" ? update98Sections : update.slug === "update-97" ? update97Sections : update.slug === "update-96" ? update96Sections : update.slug === "update-95" ? update95Sections : update.slug === "update-94" ? update94Sections : update.slug === "update-93" ? update93Sections : update.slug === "update-92" ? update92Sections : update.slug === "update-91" ? update91Sections : update.slug === "update-90" ? update90Sections : null;

  const sectionIds = update.slug === "update-101" ? update101SectionIds : update.slug === "update-100" ? update100SectionIds : update.slug === "update-99" ? update99SectionIds : [];
  const officialSourceUrl = update.slug === "update-101" ? update101SourceUrl : update.slug === "update-100" ? update100SourceUrl : update.slug === "update-99" ? update99SourceUrl : null;

  const focusStyles = (update.focusStyles ?? [])
    .map((slug) => featuredStyles.find((style) => style.slug === slug))
    .filter(Boolean);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/updates" className="hover:text-white transition-colors">Updates</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">{update.title}</span>
      </div>

      <article className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <div className="inline-flex rounded-full border border-accent-orange/20 bg-accent-orange/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent-orange">
          {officialSections ? `Update ${update.slug.split("-")[1]}` : `${update.sourceTier} source set`}
        </div>
        <h1 className="mt-4 text-4xl font-heading font-black text-white md:text-5xl">
          {update.slug === "update-94" ? "Volleyball Legends Update 94 Patch Notes" : update.title}
        </h1>
        <p className="mt-3 text-sm uppercase tracking-[0.18em] text-muted">{update.published}{["update-99", "update-100", "update-101"].includes(update.slug) ? " · ET" : ""}</p>
        {officialSourceUrl && <a href={officialSourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update {update.slug.split("-")[1]} announcement</a>}
        {update.slug !== `update-${latestGameUpdate.updateNumber}` && (
          <aside aria-label="Historical update" className="mt-5 rounded-2xl border border-accent-gold/30 bg-accent-gold/10 p-4">
            <p className="font-semibold text-white">Historical update</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              These notes describe this release. Limited events and offers may have ended. See the{" "}
              <Link href={`/updates/update-${latestGameUpdate.updateNumber}`} className="text-accent-teal underline underline-offset-4">latest update</Link>{" "}
              for current announcements.
            </p>
          </aside>
        )}
        <p className="mt-5 text-base leading-7 text-muted md:text-lg">{update.bodySummary ?? update.summary}</p>

        {!officialSections && <>
        <div className="mt-8 rounded-[2rem] border border-accent-gold/20 bg-accent-gold/10 p-6">
          <h2 className="text-2xl font-heading font-bold text-white">Evidence and affected pages</h2>
          <p className="mt-3 text-sm leading-6 text-slate-200">Source tier: <strong className="text-white">{update.sourceTier}</strong> · last checked {update.lastChecked ?? update.published}.</p>
          <p className="mt-3 text-sm leading-6 text-muted">{update.evidenceNote ?? "This is a historical update summary. Cross-check the official Discord before treating a time-sensitive item as current."}</p>
          <a href={siteConfig.officialLinks.discord} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-accent-teal hover:text-white">Official Discord verification route</a>
          {update.affectedPages?.length ? <div className="mt-5 flex flex-wrap gap-3">{update.affectedPages.map((page) => <Link key={page.href} href={page.href} className="rounded-full border border-white/10 bg-background/65 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/25">{page.label}</Link>)}</div> : null}
        </div>

        </>}
        {officialSections && officialSections.map((section, index) => (
          <section id={sectionIds[index]} key={section.title} className={`mt-8 ${["update-100", "update-101"].includes(update.slug) ? "scroll-mt-40 " : ""}rounded-3xl border border-white/10 bg-background/65 p-6`}>
            <h2 className="text-2xl font-heading font-bold text-white">{section.title}</h2>
            {update.slug === "update-101" && sectionIds[index] === "christmas-returns" && <ChristmasReturnPosters />}
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {update.slug === "update-101" && update101GuideLinks[sectionIds[index]]?.map(link => <Link key={link.href} href={link.href} className="mt-4 mr-5 inline-block text-sm text-accent-teal underline underline-offset-4">{link.label}</Link>)}
            {update.slug === "update-101" && ["christmas-returns", "christmas-presents", "match-gifts"].includes(sectionIds[index]) && (
              <a href={sectionIds[index] === "christmas-presents" ? christmasReturns.giftSource : christmasReturns.revealSource}
                target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">
                {sectionIds[index] === "christmas-presents" ? "Christmas gift announcement" : "Akari, Jinko and match gifts announcement"}
              </a>
            )}
            {update.slug === "update-101" && sectionIds[index] === "lead-feet-return" && <a href={update101HotfixSourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official Hotfix 101.1.0</a>}
            {update.slug === "update-100" && update100GuideLinks[sectionIds[index]]?.map(link => <Link key={link.href} href={link.href} className="mt-4 mr-5 inline-block text-sm text-accent-teal underline underline-offset-4">{link.label}</Link>)}
            {update.slug === "update-100" && sectionIds[index] === "timeskip-hinto-return" && <div className="mt-4 flex flex-wrap gap-4"><Link href="/tools/style-compare?a=timeskip-hinto" className="text-sm text-accent-teal underline underline-offset-4">Compare Timeskip Hinto</Link><Link href="/tools/reroll-advisor?target=timeskip-hinto" className="text-sm text-accent-teal underline underline-offset-4">Plan Lucky Spins</Link></div>}
            {update.slug === "update-100" && sectionIds[index] === "spin-handout" && <a href={update100HandoutSourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official handout extension</a>}
            {update.slug === "update-99" && (section.title === "Season 21: Christmas" || section.title === "Two new bundles") && <Link href="/guides/player-cards#season-21" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Season 21 cards and bundle rewards</Link>}
            {section.title === "Feiko returns" && <Link href="/styles/feiko" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Feiko return and guide</Link>}
            {section.title === "New Secret style: Koruto" && <Link href="/styles/koruto" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Koruto DRAW guide</Link>}
            {section.title === "Yogan returns" && <Link href="/styles/yogan" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Yogan return and guide</Link>}
            {(section.title === "Riku rework: REBOUND" || section.title === "Riku REBOUND buff") && <Link href="/styles/riku" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Riku REBOUND guide</Link>}
            {section.title === "Timeskip Okazu rework and return" && <Link href="/styles/timeskip-okazu" className="mt-4 inline-block text-accent-teal underline underline-offset-4">Timeskip Okazu guide</Link>}
            {section.title === "Cursed Tournament rewards and shop deadline" && <Link href="/guides/cursed-tournament" className="mt-4 inline-block text-accent-teal underline underline-offset-4">Tournament rewards and shop prices</Link>}
            {section.title === "Cursed 1v1 Tournament" && <Link href="/guides/cursed-tournament" className="mt-4 inline-block text-accent-teal underline underline-offset-4">See tournament times, rules, and rewards</Link>}
            {section.title === "Kijo return" && <Link href="/styles/kijo" className="mt-4 inline-block text-accent-teal underline underline-offset-4">Kijo skills and return window</Link>}
            {section.title === "Mamori adjustments" && <Link href="/styles/mamori" className="mt-4 inline-block text-accent-teal underline underline-offset-4">Mamori skills and Mastery</Link>}
            {section.title === "New style: Mamori" && <Link href="/styles/mamori" className="mt-4 inline-block text-accent-teal underline underline-offset-4 hover:text-white">Explore Mamori skills and Mastery</Link>}
            {section.title === "Style and Ability slot rework" && <Link href="/guides/style-ability-slots" className="mt-4 inline-block text-accent-teal underline underline-offset-4 hover:text-white">View slot prices and buying guide</Link>}
          </section>
        ))}

        {!["update-91", "update-92", "update-93", "update-94", "update-95", "update-96", "update-97", "update-98", "update-99", "update-100", "update-101"].includes(update.slug) && <div className="mt-8 rounded-[2rem] border border-white/10 bg-background/65 p-6">
          <h2 className="text-2xl font-heading font-bold text-white">Key patch takeaways</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
            {update.highlights.map((highlight) => (
              <li key={highlight} className="rounded-2xl border border-white/10 bg-surface/60 px-4 py-3">
                {highlight}
              </li>
            ))}
          </ul>
        </div>}

        {["update-97", "update-98", "update-99", "update-100", "update-101"].includes(update.slug) ? <Link href="/codes" className="mt-6 inline-flex rounded-full bg-accent-teal px-5 py-3 text-sm font-semibold text-background">View codes and redemption steps</Link> : <div className="mt-8 rounded-[2rem] border border-white/10 bg-background/65 p-6">
          <h2 className="text-2xl font-heading font-bold text-white">Codes connected to this patch</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {update.codes.map((code) => (
              <Link
                key={code}
                href="/codes"
                className="rounded-full border border-white/10 bg-surface/70 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/25"
              >
                {code}
              </Link>
            ))}
          </div>
        </div>}
      </article>

      {!officialSections && <NextStepPanel
        eyebrow="After reading the patch"
        title="Turn this update into a decision"
        description="Patch notes only matter if they change what you chase next. Use the live update to decide whether to spend spins now, compare the featured style against your current pick, or just bank resources."
        actions={[
          {
            href: focusStyles[0] ? `/styles/${focusStyles[0]!.slug}` : "/styles",
            title: focusStyles[0] ? `Open ${focusStyles[0]!.name}` : "Open featured styles",
            description: "Go from patch notes to the specific style pages this update actually changed demand for.",
          },
          {
            href: "/codes",
            title: "Grab the linked codes",
            description: "Max out the update's obvious free value before you decide whether to spend anything.",
          },
          {
            href: "/tools/reroll-advisor",
            title: "Decide whether this banner is worth it",
            description: "Use the reroll tool to turn the patch hype into a keep-or-spin call.",
          },
        ]}
      />}
    </div>
  );
}
