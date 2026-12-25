import type { SearchResult } from "../components/volleyball/SearchResults";
import { abilities, activeCodes, availabilityEvents, featuredStyles, guideCards, pageFreshness, toolCards, updates } from "./volleyball";
import { christmasCodes } from "./codes-automation";
import { comparisonStyles, styleGuideHref } from "./style-comparison";
import { styleAliases } from "./style-catalog";
import { season21Rewards, update99Sections } from "./update-99";
import { christmasReturns, christmasBundleContents, christmasBundlesDeadline, update101, update101Bundles, update101HotfixNotice, update101Sections, update101SectionIds } from "./update-101";
import { update100CardBundles, update100Clans, update100SnowyMessBundle } from "./update-100";

const currentEventItems = update101Sections[update101SectionIds.indexOf("lucky-event")].items;
const latestHintoReturn = availabilityEvents.find(event => event.subjectType === "Style" && event.subjectSlug === "timeskip-hinto");
const latestKyamoReturn = availabilityEvents.find(event => event.subjectType === "Style" && event.subjectSlug === "timeskip-kyamo");

export const seasonalResults: SearchResult[] = [
  ...update101Bundles.map(bundle => ({
    title: bundle.name,
    href: `/guides/player-cards#${bundle.id}`,
    type: "Bundle",
    source: "Official",
    summary: `${christmasBundleContents(bundle)}. Bundle window ends ${christmasBundlesDeadline}. Check the in-game shop before buying.`,
    keywords: [bundle.name, "christmas", "bundle", "update 101", ...bundle.items.flatMap(item => [item.name, item.kind, item.name.replace(/’/g, "'"), item.name.replace(/[’']/g, "")])],
  })),
  ...update101Bundles.flatMap(bundle => bundle.items.filter(item => item.kind === "player card" || item.kind === "profile art").map(item => ({
    title: `${item.name} ${item.kind}`,
    href: `/guides/player-cards#${bundle.id}`,
    type: item.kind === "player card" ? "Player Card" : "Profile Art",
    source: "Official",
    summary: `Included in the ${bundle.name}. Bundle window ends ${christmasBundlesDeadline}. Check the in-game shop before buying.`,
    keywords: [item.name, item.kind, item.name.replace(/’/g, "'"), item.name.replace(/[’']/g, ""), bundle.name, "christmas", "update 101"],
  }))),
  ...update100CardBundles.map(bundle => ({ title: bundle.name, href: `/guides/player-cards#${bundle.id}`, type: "Bundle", source: "Official", summary: `${bundle.playerCard} player card with the ${bundle.extra}. Check the current shop listing.`, keywords: [bundle.name, bundle.playerCard, bundle.extra, "player card", "update 100"] })),
  { title: update100SnowyMessBundle.name, href: "/updates/update-100#bundles", type: "Bundle", source: "Official", summary: `${update100SnowyMessBundle.scoreEffect} score effect, ${update100SnowyMessBundle.ball} ball and ${update100SnowyMessBundle.emote} emote. Check the shop for current availability.`, keywords: [update100SnowyMessBundle.name, update100SnowyMessBundle.scoreEffect, update100SnowyMessBundle.ball, update100SnowyMessBundle.emote, "snowy mess", "bundle", "update 100"] },
  { title: "Season 21 Christmas rewards", href: "/updates/update-99#season-21", type: "Update", source: "Official", summary: "Christmas cosmetics, the Advent Calendar announcement, Winter Forest and Arctic Shipwreck maps.", keywords: ["season 21", "christmas", "adventcalendar", ...update99Sections[0].items] },
  { title: "Season 21 player cards", href: "/guides/player-cards#season-21", type: "Guide", source: "Official", summary: season21Rewards.playerCards.join(", ")+". Check the in-game reward requirements.", keywords: ["player cards", "christmas", ...season21Rewards.playerCards] },
  { title: season21Rewards.snowday.name, href: "/guides/player-cards#buried", type: "Bundle", source: "Official", summary: "Includes the Buried player card and Snow Meteors score effect. Check the current shop listing.", keywords: ["snowday", "buried", "snow meteors", "player card"] },
  { title: season21Rewards.winter.name, href: "/guides/player-cards#wintery-eve", type: "Bundle", source: "Official", summary: "Wintery Eve profile art, Winter Is Coming score effect, Pine Cone ball and Build a Snowman collaborative emote. Check the shop for remaining stock.", keywords: ["winter is coming", "wintery eve", "pine cone", "build a snowman", "profile art"] },
  { title: season21Rewards.afkBall.name, href: "/guides/afk-mode#moon-cloud-ball", type: "Reward", source: "Official", summary: `Listed for ${season21Rewards.afkBall.mode} at ${season21Rewards.afkBall.chance}. This is separate from Lucky Spin chances.`, keywords: ["moon cloud", "afk", "afk mode", "ball", "0.08%"] },
];

export const staticResults: SearchResult[] = [
  { title: "Kazana Christmas return", href: "/style-return-dates#christmas-returns", type: "Style", source: "Official", summary: `48-hour return · ${christmasReturns.kazanaWindow}.`, keywords: ["kazana", "return dates", "48 hours", "christmas", "update 101", "lucky style spins"] },
  { title: "Akari and Jinko Christmas return", href: "/updates/update-101#christmas-returns", type: "Update", source: "Official", summary: christmasReturns.nextWindow, keywords: ["akari", "jinko", "xmas", "mystery style", "24 hours", "next return", "stylotron", "update 101"] },
  { title: "Santa and the elves", href: "/updates/update-101#match-gifts", type: "Reward", source: "Official", summary: christmasReturns.matchGifts, keywords: ["ranked", "ice fishing", "elves", "santa", "keepsake", "100 lucky style spins", "christmas gifts", "update 101"] },
  { title: "Christmas present #1", href: "/guides/beginner#christmas-presents", type: "Update", source: "Official", summary: christmasReturns.present, keywords: ["xmas presents", "afk", "60 minutes", "15 lucky style spins", "free spins", "christmas surprise", "under the tree", "christmas gifts", "update 101"] },
  { title: "Timeskip Hinto", href: "/styles/timeskip-hinto", type: "Style", source: "Official", summary: latestHintoReturn ? `${latestHintoReturn.note} Announced window: ${latestHintoReturn.window}.` : "Check TSH’s return status and current Mastery requirements in-game.", keywords: ["timeskip-hinto", ...styleAliases["timeskip-hinto"], "TSH", "masteries", "mastery", "return", `update ${latestHintoReturn?.updateNumber ?? 100}`] },
  { title: "Timeskip Kyamo", href: "/styles/timeskip-kyamo", type: "Style", source: "Official", summary: latestKyamoReturn ? `${latestKyamoReturn.note} Announced window: ${latestKyamoReturn.window}.` : "Check TSK’s return status in the Style pool before rolling.", keywords: ["timeskip-kyamo", ...styleAliases["timeskip-kyamo"], ...(featuredStyles.find(style => style.slug === "timeskip-kyamo")?.searchTerms ?? []), "return", "christmas", "update 101"] },
  { title: "STYLOTRON style returns screen", href: "/updates/update-101#stylotron", type: "Update", source: "Official", summary: "Find STYLOTRON in the lobby to see returning styles, the next-return countdown and hints.", keywords: ["stylotron", "style returns", "return screen", "countdown", "christmas", "nametag", "update 101"] },
  { title: "Lead Feet and Mag Pull hotfix", href: "/updates/update-101#lead-feet-return", type: "Ability", source: "Official", summary: update101HotfixNotice, keywords: ["lead feet", "mag pull", "magnetic pull", "hotfix", "101.1.0", "pool", "new server", "update 101"] },
  { title: "Clans", href: "/guides/clans", type: "Guide", source: "Official", summary: "Create or join at level 30+. Clans start with 12 members and can grow to 24. Earn Clan Points in ranked for Clan Track rewards.", keywords: ["clan", "clans", "guild", "guilds", "level 30", "clan points", "clan track", "tag", "emblem", "update 100"] },
  { title: "First Clan Season rewards", href: "/guides/clans#season-rewards", type: "Guide", source: "Official", summary: `The Top ${update100Clans.rewardedClans.toLocaleString("en-US")} clans receive rewards when the first Clan Season ends, announced for ${update100Clans.firstSeasonEnd}. Check the in-game reward details.`, keywords: ["clan season", "clan leaderboard", "clan rewards", "top 1000 clans", "top 1,000 clans", "top1000", update100Clans.firstSeasonEnd, "update 100"] },
  { title: "AFK Mode", href: "/guides/afk-mode", type: "Guide", source: "Official", summary: "The AFK Place has a 10-minute spin wheel. Check its Lucky Spin rewards in-game.", keywords: ["afk", "afk place", "afk spin wheel", "10 minute", "lucky spins", "update 100"] },
  { title: `Update ${update101.updateNumber} 2× Lucky Christmas`, href: `/updates/update-${update101.updateNumber}#lucky-event`, type: "Update", source: "Official", summary: currentEventItems[0], keywords: [`update ${update101.updateNumber}`, "christmas", "2x luck", "2x lucky", "2× lucky", "secret pity", ...currentEventItems] },
  { title: "Update 100 spin handout — ended", href: "/updates/update-100#spin-handout", type: "Update", source: "Official", summary: "The December 12 update-day handout has ended. It was separate from the AFK spin wheel and code rewards.", keywords: ["update 100", "lucky spin handout", "lucky style spins", "lucky ability spins", "handout", "ended"] },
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
    summary: "Secret pity thresholds, baseline chances, and the latest announced 2× Lucky event dates.",
    keywords: ["pity", "spin", "lucky", "secret", "evo", "drop rate"],
  },
];

export function buildSearchIndex(): SearchResult[] {
  const staticStylePaths = new Set(staticResults.filter(result => result.type === "Style").map(result => result.href));
  const seen = new Set<string>();
  return [
    ...seasonalResults,
    ...staticResults,
    ...christmasCodes.map((entry) => ({
      title: entry.code, type: "Code", source: "Official", href: "/codes#christmas-codes",
      expiry: { at: entry.endsAt, href: "/codes/expired#christmas-codes" },
      summary: `${entry.reward} · Deadline ${entry.deadline} (2026).`,
      keywords: [entry.code, entry.reward, "temporary", "christmas", "xmas codes"],
    })),
    ...activeCodes.map((entry) => ({
      title: entry.code,
      href: "/codes",
      type: "Code",
      source: entry.sourceTier,
      summary: `${entry.reward}. Released ${entry.releaseDate}. Status: ${entry.status}.`,
      keywords: [entry.code, entry.reward, entry.releaseDate, entry.status, entry.sourceNote],
    })),
    ...comparisonStyles.filter(style => !staticStylePaths.has(styleGuideHref(style) ?? "")).map((style) => ({
      title: style.name,
      href: styleGuideHref(style) ?? `/tools/style-compare?a=${encodeURIComponent(style.slug)}`,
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
