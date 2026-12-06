import type { SearchResult } from "../components/volleyball/SearchResults";
import { abilities, activeCodes, availabilityEvents, featuredStyles, guideCards, pageFreshness, toolCards, updates } from "./volleyball";
import { comparisonStyles } from "./style-comparison";
import { styleAliases } from "./style-catalog";
import { season21Rewards, update99Sections } from "./update-99";

export const seasonalResults: SearchResult[] = [
  { title: "Season 21 Christmas rewards", href: "/updates/update-99#season-21", type: "Update", source: "Official", summary: "Christmas cosmetics, the Advent Calendar announcement, Winter Forest and Arctic Shipwreck maps.", keywords: ["season 21", "christmas", "adventcalendar", ...update99Sections[0].items] },
  { title: "Season 21 player cards", href: "/guides/player-cards#season-21", type: "Guide", source: "Official", summary: season21Rewards.playerCards.join(", ")+". Check the in-game reward requirements.", keywords: ["player cards", "christmas", ...season21Rewards.playerCards] },
  { title: season21Rewards.snowday.name, href: "/guides/player-cards#buried", type: "Bundle", source: "Official", summary: "Includes the Buried player card and Snow Meteors score effect. Check the current shop listing.", keywords: ["snowday", "buried", "snow meteors", "player card"] },
  { title: season21Rewards.winter.name, href: "/guides/player-cards#wintery-eve", type: "Bundle", source: "Official", summary: "Wintery Eve profile art, Winter Is Coming score effect, Pine Cone ball and Build a Snowman collaborative emote. Check the shop for remaining stock.", keywords: ["winter is coming", "wintery eve", "pine cone", "build a snowman", "profile art"] },
  { title: season21Rewards.afkBall.name, href: "/updates/update-99#season-21", type: "Reward", source: "Official", summary: `Listed for ${season21Rewards.afkBall.mode} at ${season21Rewards.afkBall.chance}. This is separate from Lucky Spin chances.`, keywords: ["moon cloud", "afk", "afk mode", "ball", "0.08%"] },
];

export const staticResults: SearchResult[] = [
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

export function buildSearchIndex(): SearchResult[] {
  const staticStylePaths = new Set(staticResults.filter(result => result.type === "Style").map(result => result.href));
  const seen = new Set<string>();
  return [
    ...seasonalResults,
    ...staticResults,
    ...activeCodes.map((entry) => ({
      title: entry.code,
      href: "/codes",
      type: "Code",
      source: entry.sourceTier,
      summary: `${entry.reward}. Released ${entry.releaseDate}. Status: ${entry.status}.`,
      keywords: [entry.code, entry.reward, entry.releaseDate, entry.status, entry.sourceNote],
    })),
    ...comparisonStyles.filter(style => !staticStylePaths.has(style.href ?? "")).map((style) => ({
      title: style.name,
      href: style.href ?? `/tools/style-compare?a=${encodeURIComponent(style.slug)}`,
      type: "Style",
      source: "Site guide",
      summary: `${style.rarity} · ${style.bestRoles.join(" / ")}. ${style.olderNotes ? "Earlier community notes. " : ""}Compare the recorded role and mechanics before choosing.`,
      keywords: [style.slug, style.rarity, style.mechanic, ...style.bestRoles, ...(styleAliases[style.slug] ?? []), ...(featuredStyles.find(entry => entry.slug === style.slug)?.searchTerms ?? []), ...availabilityEvents.filter(event => event.subjectType === "Style" && event.subjectSlug === style.slug).flatMap(event => [event.label, event.window])],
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
  ].filter(result => {
    const key = `${result.href}\u0000${result.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
