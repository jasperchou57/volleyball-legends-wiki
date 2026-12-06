import { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults, SearchPageContent, type SearchResult } from "@/components/volleyball/SearchResults";
import {
  abilities,
  activeCodes,
  featuredStyles,
  guideCards,
  pageFreshness,
  toolCards,
  updates,
} from "@/data/volleyball";

export const metadata: Metadata = {
  title: "Search Volleyball Legends Wiki",
  description: "Search Volleyball Legends codes, styles, abilities, updates, guides, tools, and source-labeled wiki pages.",
  alternates: { canonical: "/search" },
};

const staticResults: SearchResult[] = [
  { title: "Koruto", href: "/styles/koruto", type: "Style", source: "Official", summary: "Ground defense, jump sets, spikes and serves load rounds. Use Special in midair to DRAW after loading 3. Three rounds fire slowly; a full six fire faster than a normal spike.", keywords: ["koruto", "draw", "rounds", "special", "update 98", "high noon"] },
  {
    title: "Riku",
    href: "/styles/riku",
    type: "Style",
    source: "Wiki Guide",
    summary: "Use Special to raise REBOUND walls. Update 97 reduces the charge requirement by one spike; no return is announced.",
    keywords: ["riku", "rebound", "holo walls", "rework", "special", "update 96", "update 97"],
  },
  { title: "Cursed Tournament", href: "/guides/cursed-tournament", type: "Guide", source: "Official", summary: "The tournament and its shop have ended. Review placement rewards, past shop items, and tournament rules.", keywords: ["cursed", "tournament", "tokens", "shop", "1v1", "rewards"] },
  { title: "Mamori", href: "/styles/mamori", type: "Style", source: "Official", summary: "Middle blocker with Parry, Perfect Parry, aerial Charge, and five Mastery upgrades.", keywords: ["mamori", "shieldbearer", "parry", "charge", "mastery", "blocker"] },
  {
    title: "Codes",
    href: "/codes",
    type: "Codes",
    source: "Community",
    summary: `New codes, rewards, and older codes to check in-game. Last checked ${pageFreshness.codesLastChecked}.`,
    keywords: ["codes", "code", "spins", "lucky spins", "redeem"],
  },
  {
    title: "Next Update Tracker",
    href: "/next-update",
    type: "Update",
    source: "Official watch",
    summary: "See the next weekly update window and the latest announced release.",
    keywords: ["next update", "latest update", "update tracker", "discord", "roblox api"],
  },
  {
    title: "Style Tier List",
    href: "/tier-list/styles",
    type: "Tier List",
    source: "Community",
    summary: `Community-maintained style ranking. Last updated ${pageFreshness.tierListLastUpdated}.`,
    keywords: ["tier list", "best style", "styles", "meta"],
  },
  {
    title: "Pity System",
    href: "/guides/pity-system",
    type: "Guide",
    source: "Community",
    summary: "Secret pity thresholds, baseline chances, and the Update 99 event dates.",
    keywords: ["pity", "spin", "lucky", "secret", "evo", "drop rate"],
  },
];

function buildSearchIndex(): SearchResult[] {
  return [
    ...staticResults,
    ...activeCodes.map((entry) => ({
      title: entry.code,
      href: "/codes",
      type: "Code",
      source: entry.sourceTier,
      summary: `${entry.reward}. Released ${entry.releaseDate}. Status: ${entry.status}.`,
      keywords: [entry.code, entry.reward, entry.releaseDate, entry.status, entry.sourceNote],
    })),
    ...featuredStyles.map((style) => ({
      title: style.name,
      href: `/styles/${style.slug}`,
      type: "Style",
      source: style.sourceTier,
      summary: `${style.rarity} ${style.role}. Tier ${style.communityTier}. ${style.summary}`,
      keywords: [style.slug, style.rarity, style.role, style.communityTier, style.availability, ...style.searchTerms],
    })),
    ...abilities.map((ability) => ({
      title: ability.name,
      href: `/abilities/${ability.slug}`,
      type: "Ability",
      source: ability.sourceTier,
      summary: `${ability.rarity} ${ability.kind}. Tier ${ability.communityTier}. ${ability.summary}`,
      keywords: [ability.slug, ability.rarity, ability.kind, ability.communityTier, ...ability.searchTerms],
    })),
    ...updates.map((update) => ({
      title: update.title,
      href: `/updates/${update.slug}`,
      type: "Update",
      source: update.sourceTier,
      summary: `${update.published}. ${update.bodySummary ?? update.summary}`,
      keywords: [update.slug, update.published, ...update.highlights, ...update.codes, ...(update.focusStyles ?? [])],
    })),
    ...guideCards.map((guide) => ({
      title: guide.title,
      href: guide.href,
      type: "Guide",
      source: "Site",
      summary: guide.description,
      keywords: [guide.title, guide.description],
    })),
    ...toolCards.map((tool) => ({
      title: tool.title,
      href: tool.href,
      type: "Tool",
      source: "Site",
      summary: tool.description,
      keywords: [tool.title, tool.description],
    })),
  ];
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchPageContent query="" results={staticResults} />}>
      <SearchResults index={buildSearchIndex()} suggested={staticResults} />
    </Suspense>
  );
}
