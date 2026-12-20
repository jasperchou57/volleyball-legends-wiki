import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { season21Rewards, update99SourceUrl } from "@/data/update-99";
import { update100CardBundles, update100SourceUrl } from "@/data/update-100";
import { christmasBundlesDeadline, christmasBundlesEndAt, update101Bundles, update101SourceUrl } from "@/data/update-101";

export const metadata: Metadata = {
  title: "Volleyball Legends Player Cards Guide",
  description:
    "Find the Candy Cane and Presents for Everyone player cards, He’s Watchin’ profile art, Christmas bundle contents and the December 26 deadline.",
  alternates: { canonical: "/guides/player-cards" },
};

const cardNotes = [
  { title: "Roast Turkey Player Card", body: "Included in the Update 97 Thanksgiving Bundle, alongside the Turkey Stampede score effect and Thanksgiving Dinner collaborative emote for up to five players." },
  { title: "Season 20 player cards", body: "The Wild West season adds the Saloon player card, Spiky Camo player card, and Season 20 Dynamic Ranked Card." },
  { title: "Outlaw Player Card", body: "Was included in the Easy Money Bundle. Its announced window ended November 21, 2026 at 11:30 AM ET. The bundle also included the Money Bag ball, Coin Flip emote, John Hood score effect, and Sundown profile art." },
  { title: "Cosmic Horror Player Card", body: "Was offered for 10,000 Challenger Tokens in the limited-stock Cursed Tournament Shop. That shop window ended November 7, 2026 at 10:30 AM ET." },
  { title: "Cursed Tournament Top 1 custom card", body: "The custom player card was a Top 1 reward in the Cursed Tournament, alongside the Cursed Top 1 title and Cursed 1 Flame Jersey. The competition ended October 31, 2026 at 11:30 AM ET." },
  {
    title: "Jinko Cooked Player Card",
    body: "Complete quests with Jinko and reach Mastery Level 4 to unlock the Jinko Cooked Player Card.",
  },
  {
    title: "Skeleton Player Card",
    body: "The Skeleton Player Card was offered in the 1,299-Robux Skeleton Bundle during Update 90, with an announced end date of October 17, 2026. The bundle also included the Rattling Jaw Ball, Skeleton Grab Score Effect, and Shield Bash Emote.",
  },
];

export default function PlayerCardsGuidePage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">Player Cards</span>
      </div>

      <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <h1 className="text-4xl font-heading font-black text-white md:text-5xl">
          Volleyball Legends Player Cards
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted md:text-lg">
          Find Christmas bundle cards, profile art, Season 21 rewards and earlier cards.
        </p>
        <Link href="#update-101" className="mt-4 inline-block text-sm font-semibold text-accent-teal underline underline-offset-4">See Update 101 Christmas bundles</Link>
      </section>

      <section id="update-101" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 101 · Christmas bundles</p>
        <h2 className="mt-3 text-2xl font-heading font-bold text-white">Christmas player cards and profile art</h2>
        <p className="mt-3 text-sm leading-7 text-muted">For player cards, choose Candy Cane or Christmas Delivery. He’s Watchin’ in the Krampus Bundle is profile art.</p>
        <p className="mt-3 text-sm leading-7 text-white">Bundle window ends <time dateTime={christmasBundlesEndAt}>{christmasBundlesDeadline}</time>.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {update101Bundles.map(bundle => <article id={bundle.id} key={bundle.id} className="scroll-mt-40 rounded-2xl border border-white/10 bg-background/60 p-5">
            <h3 className="text-xl font-heading font-bold text-white">{bundle.name}</h3>
            <ul className="mt-4 space-y-4">
              {bundle.items.map(item => <li key={item.name}>
                <span className="block text-xs capitalize tracking-wide text-accent-teal">{item.kind}</span>
                <span className="mt-1 block text-sm leading-6 text-white">{item.name}</span>
              </li>)}
            </ul>
          </article>)}
        </div>
        <p className="mt-4 text-sm leading-7 text-muted">Check the in-game shop for prices and availability before buying.</p>
        <a href={update101SourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update 101 bundle announcement</a>
      </section>

      <section id="update-100" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 100</p>
        <h2 className="mt-3 text-2xl font-heading font-bold text-white">Making Smores and Campfire player cards</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {update100CardBundles.map(bundle => <div id={bundle.id} key={bundle.id} className="scroll-mt-40 rounded-2xl border border-white/10 bg-background/60 p-4">
            <h3 className="text-lg font-heading font-bold text-white">{bundle.playerCard} player card</h3>
            <p className="mt-3 text-sm leading-7 text-muted">Included in the {bundle.name} with the {bundle.extra}.</p>
          </div>)}
        </div>
        <p className="mt-4 text-sm leading-7 text-muted">Check the current shop listing for each bundle’s price, contents and availability before buying.</p>
        <a href={update100SourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update 100 bundle announcement</a>
      </section>

      <section id="season-21" className="mt-8 scroll-mt-40 rounded-[2rem] border border-accent-teal/25 bg-surface/80 p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-teal">Update 99 · Christmas season</p>
        <h2 className="mt-3 text-2xl font-heading font-bold text-white">Season 21 player cards</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-7 text-muted">{season21Rewards.playerCards.map(card => <li key={card}>{card}</li>)}</ul>
        <p className="mt-4 text-sm leading-7 text-muted">Check the in-game reward menu for how to unlock each card.</p>
      </section>

      <section id="buried" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Buried player card</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Included in the {season21Rewards.snowday.name} with the {season21Rewards.snowday.scoreEffect} score effect. Check the current shop listing before buying.</p>
      </section>

      <section id="wintery-eve" className="mt-5 scroll-mt-40 rounded-[2rem] border border-border bg-surface/80 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Wintery Eve profile art</h2>
        <p className="mt-3 text-sm leading-7 text-muted">The {season21Rewards.winter.name} includes {season21Rewards.winter.profileArt} profile art, the {season21Rewards.winter.scoreEffect} score effect, {season21Rewards.winter.ball} ball and {season21Rewards.winter.emote} collaborative emote.</p>
        <p className="mt-3 text-sm leading-7 text-muted">The announcement listed {season21Rewards.winter.announcedStock.toLocaleString("en-US")} bundles at launch. Check the shop for the price and remaining stock.</p>
        <p className="mt-3 text-xs leading-6 text-muted">Wintery Eve is profile art; Buried is a player card.</p>
      </section>
      <a href={update99SourceUrl} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm text-accent-teal underline underline-offset-4">Official Update 99 announcement</a>

      <section className="mt-10">
        <h2 className="text-2xl font-heading font-bold text-white">Earlier card announcements</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Past announcements do not confirm current shop availability.</p>
      <div className="mt-5 space-y-4">
        {cardNotes.map((note) => (
          <section key={note.title} className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">{note.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{note.body}</p>
          </section>
        ))}
      </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <Link href="/updates/update-99#season-21" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-2xl font-heading font-bold text-white">Season 21 rewards</h2>
          <p className="mt-3 text-sm leading-6 text-muted">See the Christmas cosmetics, Advent Calendar announcement and new maps.</p>
        </Link>
        <Link href="/updates/update-97" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-2xl font-heading font-bold text-white">Thanksgiving Bundle</h2>
          <p className="mt-3 text-sm leading-6 text-muted">See the Roast Turkey card, collaborative emote, and score effect.</p>
        </Link>
        <Link href="/guides/cursed-tournament" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20"><h2 className="text-xl font-heading font-bold text-white">Cursed Tournament rewards</h2><p className="mt-3 text-sm leading-6 text-muted">Review placement rewards and the past Tournament Shop. Its window ended November 7, 2026.</p></Link>
        <Link href="/updates/update-95" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-xl font-heading font-bold text-white">Season 20 rewards</h2>
          <p className="mt-3 text-sm leading-6 text-muted">See the Wild West season cosmetics and Easy Money Bundle.</p>
        </Link>
        <Link href="/styles/jinko" className="rounded-[2rem] border border-border bg-surface/80 p-6 transition hover:border-white/20">
          <h2 className="text-xl font-heading font-bold text-white">Jinko Mastery</h2>
          <p className="mt-3 text-sm leading-6 text-muted">See all five Jinko Mastery reward levels and the announced return window.</p>
        </Link>
      </section>
    </div>
  );
}
