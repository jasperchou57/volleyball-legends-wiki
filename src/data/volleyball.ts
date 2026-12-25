import { mergeAutomatedCodes, automatedCheckedAt, automatedContentUpdatedAt } from "./codes-automation";
import { update97 } from "./update-97";
import { update98, korutoEndsAt } from "./update-98";
import { update99, feikoEndsAt } from "./update-99";
import { update100, timeskipHintoEndsAt } from "./update-100";
import { update101, christmasReturns, christmasStyleEndsAt, update101AbilityNotices } from "./update-101";
export { update101, update101Sections } from "./update-101";
export { update100, update100Sections } from "./update-100";
export { update99, update99Sections } from "./update-99";
export { update98, update98Sections } from "./update-98";
export { update97 } from "./update-97";
export type SourceTier = "Official" | "Community" | "Site";
export type VerificationStatus = "Official" | "Community verified" | "Monitoring" | "Review required";
export type CodeStatus = "Officially announced" | "Community verified" | "Needs verification";
export type AvailabilityStatus = "Available now" | "Limited window" | "Not currently available" | "Unknown";
export type StyleRarity = "Common" | "Rare" | "Legendary" | "Godly" | "Secret" | "Ultra" | "Evo";
export type Role = "Spiker" | "Setter" | "Libero" | "All-Rounder" | "Blocker";
export type CommunityTier = "S" | "A" | "B" | "C";

export type StatKey =
  | "Block"
  | "Bump"
  | "Dive"
  | "Jump"
  | "Serve"
  | "Set"
  | "Speed"
  | "Spike"
  | "Tilt";

export interface QueryChip {
  label: string;
  href: string;
}

export interface CodeEntry {
  code: string;
  reward: string;
  releaseDate: string;
  status: CodeStatus;
  sourceTier: SourceTier;
  lastChecked: string;
  sourceNote: string;
  availability?: "Active" | "Unconfirmed";
  sources?: { label: string; url: string }[];
}

export interface ExpiredCodeEntry {
  code: string;
  reward: string;
  releaseDate: string;
  expiredNote?: string;
}

export interface StyleEntry {
  slug: string;
  name: string;
  rarity: StyleRarity;
  role: Role;
  communityTier: CommunityTier;
  summary: string;
  signature: string;
  whyPlayersSearch: string;
  availability: string;
  sourceTier: SourceTier;
  bestAbilities: string[];
  bestRoles: Role[];
  searchTerms: string[];
  scores: {
    offense: number;
    control: number;
    defense: number;
    mobility: number;
    difficulty: number;
  };
  stats?: Partial<Record<StatKey, number>>;
}

export interface AbilityEntry {
  slug: string;
  name: string;
  rarity: StyleRarity;
  kind: "Offense" | "Defense" | "Utility" | "Movement";
  communityTier: CommunityTier;
  summary: string;
  whyItMatters: string;
  sourceTier: SourceTier;
  availability?: string;
  bestWith: string[];
  searchTerms: string[];
}

export interface UpdateEntry {
  bodySummary?: string;
  slug: string;
  title: string;
  published: string;
  summary: string;
  sourceTier: SourceTier;
  highlights: string[];
  codes: string[];
  focusStyles?: string[];
  lastChecked?: string;
  evidenceNote?: string;
  affectedPages?: Array<{ label: string; href: string }>;
}

export interface PatchDiffRow {
  field: string;
  before: string;
  after: string;
  delta: string;
}

export interface PatchDiffSection {
  fromSlug: string;
  toSlug: string;
  label: string;
  summary: string;
  rows: PatchDiffRow[];
}

export type TradeValueTier = "T1" | "T2" | "T3" | "T4" | "T5";
export type Obtainability = "Permanent" | "Limited" | "Unobtainable";
export type Demand = "High" | "Medium" | "Low";

export interface TradeValueEntry {
  styleSlug: string;
  rarity: StyleRarity;
  obtainability: Obtainability;
  valueTier: TradeValueTier;
  demand: Demand;
  note: string;
}

export interface DatamineSource {
  label: string;
  url: string;
  kind: "Official" | "Community";
  watchFor: string;
}

export interface HeroImage {
  cdnUrl: string;
  alt: string;
}

export interface PageFreshness {
  siteLastUpdated: string;
  siteLastUpdatedIso: string;
  officialDataLastSynced: string;
  updateTrackerLastUpdated: string;
  codesLastChecked: string;
  tierListLastUpdated: string;
  tradingLastUpdated: string;
  pityLastUpdated: string;
}

export interface CurrentGameState {
  updateNumber: number;
  releasedAt: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
  summary: string;
  nextUpdateNote: string;
  reviewNote?: string;
  officialActivity?: {
    source: "Roblox API";
    observedAt: string;
    gameUpdatedAt: string;
    summary: string;
  };
}

export interface AvailabilityEvent {
  subjectType: "Style" | "Ability";
  subjectSlug: string;
  label: string;
  window: string;
  updateNumber: number;
  status: AvailabilityStatus;
  endsAt?: string;
  debut?: boolean;
  sourceTier: SourceTier;
  note: string;
}

export interface HomepageRecentlyUpdatedPage {
  title: string;
  href: string;
  sourceLabel: string;
  updatedAt: string;
  reason: string;
}

export const siteConfig = {
  name: "Volleyball Legends Wiki",
  domain: "https://www.volleyballlegends.wiki",
  subtitle: "Codes, Styles, Abilities, Tier Lists & Update Guides",
  updateSchedule: "Weekly Saturdays at 11:30 AM ET",
  officialLinks: {
    discord: "https://discord.com/servers/volleyball-legends-1328110081136398427",
    roblox: "https://www.roblox.com/games/73956553001240/Volleyball-Legends",
    group: "https://www.roblox.com/id/communities/35330702/Volleyball-Game-Group",
  },
};

// Legacy balance snapshot: do not advance without reviewing stats and tiers.
export const currentGameState: CurrentGameState = {
  updateNumber: 80,
  releasedAt: "July 25, 2026",
  lastVerified: "July 27, 2026",
  verificationStatus: "Monitoring",
  summary: "Update 80 returned Hidari for a limited window and included an Encho balance pass.",
  nextUpdateNote: "The game normally updates on Saturdays around 11:30 AM ET. A future style return is not confirmed until the developer posts it in the official channels.",
  reviewNote: "Style and ability ratings were last reviewed on July 27, 2026 and may not reflect later balance changes. See the update archive for newer announcements.",
  officialActivity: {
    source: "Roblox API",
    observedAt: "August 8, 2026",
    gameUpdatedAt: "August 8, 2026",
    summary: "The official game listing remains labeled [UPD] Volleyball Legends and has a newer Roblox API updated timestamp. The API does not publish a complete patch breakdown, so gameplay changes and banner details remain unverified; current codes are tracked separately as community evidence.",
  },
};

// Update 90 dates below use US Eastern Time (ET).
// Official announcement supplied by the site owner on October 3, 2026 ET.
// Announcement verification is separate from in-game redemption or balance testing.
export const update90 = {
  updateNumber: 90,
  releasedAt: "October 3, 2026",
  lastVerified: "October 3, 2026",
  summary: "Jinko returns with Mastery, a Skeleton Bundle, and a reworked slot system.",
};

export const update91 = {
  updateNumber: 91,
  releasedAt: "October 10, 2026",
  lastVerified: "October 10, 2026",
  summary: "Instant replays, match highlights, a 2× Lucky event, and three new codes.",
};
// The patch tracker is separate from code-only announcement evidence.
export const update92 = {
  updateNumber: 92,
  releasedAt: "October 17, 2026",
  lastVerified: "October 17, 2026",
  summary: "Mamori joins with parries, an aerial Charge, and five Mastery upgrades, alongside a 2× Lucky event and three new codes.",
};
export const update93 = {
  updateNumber: 93,
  releasedAt: "October 24, 2026",
  lastVerified: "October 24, 2026",
  summary: "The Cursed 1v1 Tournament arrives, Kijo returns, and Mamori gets a Perfect Parry adjustment, alongside a 2× Lucky event and three new codes.",
};
// Update 94 facts transcribed from official announcement screenshots supplied by the site owner.
// All display dates are US Eastern; announcement review is not an in-game redemption test.
export const update94 = {
  updateNumber: 94,
  releasedAt: "October 31, 2026",
  lastVerified: "October 31, 2026",
  summary: "Timeskip Okazu returns with Anger and Border Set mechanics. Update 94 also adds the Vampire Bundle, a 2× Lucky event, three new codes, and bug fixes.",
};
export const update95 = {
  updateNumber: 95,
  releasedAt: "November 7, 2026",
  lastVerified: "November 8, 2026",
  summary: "Season 20 brings a Wild West theme, the Easy Money Bundle, and the Twins’ return. Update 95 also adds three new codes, a 2× Luck Weekend, and fixes for TSO and Roketto.",
};
export const update96 = {
  updateNumber: 96,
  releasedAt: "November 14, 2026",
  lastVerified: "November 15, 2026",
  summary: "Riku’s REBOUND now needs charging and activates with Special. Update 96 also adds chat bubbles, extends the Twins’ return, and brings a 2× Lucky event and three new codes.",
};
export const latestGameUpdate = update101;
export const update97Sections = [
  { title: "Yogan returns", items: ["Yogan returns for two weeks following the community vote. His announced return ends December 5, 2026 at 11:30 AM ET."] },
  { title: "Riku REBOUND buff", items: ["REBOUND now needs one fewer spike to charge. Use Special once charged to raise the hologram walls.", "Update 97 does not announce a Riku return."] },
  { title: "Thanksgiving Bundle", items: ["Includes the Turkey Stampede score effect, Thanksgiving Dinner collaborative emote for up to five players, and Roast Turkey player card."] },
  { title: "Two separate 2× Lucky events", items: [
    "Weekend: November 21, 2026 at 11:30 AM ET to November 23 at 11:30 AM ET.",
    "Thanksgiving schedule updated November 26: November 26, 2026 at 7:00 AM ET – November 27 at 7:00 AM ET (24 hours). This replaces the original midnight ET schedule.",
    "During each event, Secret Style and Ability chances rise from 0.5% to 1%, and Secret pity drops from 200 to 100 spins. Normal rates apply between the two windows."
  ] },
  { title: "Update-day spin handout — ended", items: ["The November 21 handout ran from 10:30 AM to 12:30 PM ET, with Lucky Spins every 10 minutes and 13 Lucky Spins in total. This handout has ended."] },
  { title: "Three new codes", items: ["UPDATE_97: 5 Lucky Style Spins.", "YOGAN_RETURNS: 5 Lucky Style Spins.", "TURKEY_STAMPEDE: 5 Lucky Ability Spins.", "Total: 10 Lucky Style Spins and 5 Lucky Ability Spins."] },
];
export const update96Sections = [
  { title: "Riku rework: REBOUND", items: [
    "Riku’s hologram walls are no longer always active. Charge REBOUND with 3–4 spikes, then press Special to raise the walls.",
    "Any ball can bounce off the walls, including the opposing team’s ball. The walls break after one bounce.",
    "Riku has not returned to the style rotation. This rework changes how existing owners use him; it is not a new chance to roll him."
  ] },
  { title: "Twins return extended", items: ["The Twins’ return has been extended by one week, until November 21, 2026 at 11:30 AM ET."] },
  { title: "New chat bubbles", items: ["New chat bubbles and a 2x Bubble Chat Gamepass have been added."] },
  { title: "2× Lucky event: November 14–16", items: [
    "The event runs from November 14, 2026 at 11:30 AM ET to November 16, 2026 at 11:30 AM ET.",
    "During this window, Secret Style and Ability chances increase from 0.5% to 1%, and Secret pity drops from 200 to 100 spins."
  ] },
  { title: "Update-day spin handout — ended", items: ["The November 14 handout ran from 10:30 AM to 12:30 PM ET, with Lucky Spins every 10 minutes and 13 Lucky Spins in total. This handout has ended."] },
  { title: "Three new codes", items: ["UPDATE_96: 5 Lucky Style Spins.", "RIKU_REWORK: 5 Lucky Style Spins.", "NEW_CHAT_BUBBLES: 5 Lucky Ability Spins.", "Together, these codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins. See the codes page for redemption steps and status."] },
];
export const update95Sections = [
  {
    "title": "Season 20: Wild West",
    "items": [
      "Season 20 brings a Wild West theme and new Cowboy Season Classic and Pro maps.",
      "Score effects: Dust Devil, Bottle Shootout, Mad Bull Run, and Season 20 Pro.",
      "Emotes: Bottle Standoff (a collaborative emote) and Mechanical Bull Ride.",
      "Balls: Copper Ore, Silver Ore, Gold Ore, Diamond Inclusions, Tumbleweed, and Cactus.",
      "Player cards: Saloon, Spiky Camo, and the Season 20 Dynamic Ranked Card. The season also adds the SHERIFF jersey."
    ]
  },
  {
    "title": "Easy Money Bundle",
    "items": [
      "Available until November 21, 2026 at 11:30 AM ET.",
      "Includes the Money Bag ball, Coin Flip emote, Outlaw player card, John Hood score effect, and Sundown profile art."
    ]
  },
  {
    "title": "Twins return",
    "items": [
      "The Twins return following the community poll. Their limited window runs from November 7 to November 14, 2026 at 11:30 AM ET.",
      "Timeskip Okazu also remains available until November 14, 2026 at 11:30 AM ET."
    ]
  },
  {
    "title": "2× Luck Weekend: November 7–9",
    "items": [
      "Runs from November 7, 2026 at 11:30 AM ET to November 9, 2026 at 11:30 AM ET.",
      "Secret Style and Ability chances increase from 0.5% to 1%, and Secret pity drops from 200 to 100 spins during this event."
    ]
  },
  {
    "title": "Update-day spin handout — ended",
    "items": [
      "The November 7 handout ran from 10:30 AM to 12:30 PM ET. Lucky Spins were handed out every 10 minutes, for 13 Lucky Spins in total. This handout has ended."
    ]
  },
  {
    "title": "Bug fixes",
    "items": [
      "Fixed Roketto’s jetpack staying on after switching to another style.",
      "Fixed TSO gaining Anger from a Rainbow Serve that came out too low."
    ]
  },
  {
    "title": "Three new codes",
    "items": [
      "UPDATE_95: 5 Lucky Style Spins.",
      "YEEHAW: 5 Lucky Style Spins.",
      "TWINS_STANDOFF: 5 Lucky Ability Spins.",
      "These three codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins. See the codes page for current status and redemption steps."
    ]
  }
];

export const tsoAngerMechanics = [
  "A flame icon on your hotbar shows your Anger level.",
  "Serving anything other than a Rainbow Serve adds one Anger level.",
  "Gain another Anger level after every 6 scored rallies in which you are not the server.",
  "Each level adds an extra rainbow segment to the power bar, making Rainbow Serves easier to hit.",
  "Landing a Rainbow Serve uses one Anger level. Rainbow Serves still knock opponents back.",
];
export const tsoBorderSet = "Use Jump Set with tilt to perform a Border Set. The ball travels toward the line you aim at and slows down just before the sideline, end line or net.";

export const update94Sections = [
  { title: "Timeskip Okazu rework and return", items: ["Timeskip Okazu (TSO) returns on October 31 and is available until November 14, 2026 at 11:30 AM ET."] },
  { title: "How Anger works", items: tsoAngerMechanics },
  { title: "How to use Border Set", items: [tsoBorderSet] },
  { title: "Vampire Bundle", items: ["Available until November 7, 2026 at 11:30 AM ET.", "Includes the Blood Moon score effect (Godly), Vampire Jersey (Godly), and Blood Moon profile art (Legendary).", "Look for the coffin in the lobby."] },
  { title: "2× Lucky event: October 31 – November 2", items: ["Starts October 31, 2026 at 11:30 AM ET and ends November 2, 2026 at 10:30 AM ET. The 48-hour window crosses the end of US daylight saving time.", "Secret Style and Ability chances increase from 0.5% to 1%, and Secret pity drops from 200 to 100 spins during this event."] },
  { title: "Lucky Spin handout", items: ["Scheduled for October 31, 2026, from 10:30 AM to 12:30 PM ET. Lucky Spins are handed out every 10 minutes, for a total of 12 spins."] },
  { title: "Cursed Tournament rewards and shop deadline", items: ["The Cursed Tournament ended on October 31. Placement rewards are awarded automatically on your next login.", "The Tournament Shop stays open until November 7, 2026 at 10:30 AM ET. Spend your Challenger Tokens before it closes; tokens reset with the next tournament.", "Kijo remains available until November 7, 2026 at 11:30 AM ET."] },
  { title: "Bug fixes", items: ["Fixed Riku’s special wall sometimes not appearing.", "Fixed serving getting stuck in Training if you died before tossing the ball.", "Match history now shows your team’s score first.", "You can inspect the owner of a Beach Ball or Row Boat collaborative emote again after another player joins.", "Fixed an issue with the emote wheel remembering the last selection after closing."] },
  { title: "Three new codes", items: ["UPDATE_94: 5 Lucky Style Spins.", "TSO_RETURNS: 5 Lucky Style Spins.", "VAMPIRES: 5 Lucky Ability Spins.", "This batch offers 10 Lucky Style Spins and 5 Lucky Ability Spins. See the codes page for current status and redemption steps."] },
];

export const update93Sections = [
  { title: "Cursed 1v1 Tournament", items: ["Enter the Cursed Portal in the lobby to play 1v1 matches, earn Challenger Tokens, and climb the event leaderboard. The tournament runs October 24–31, 2026, ending at 11:30 AM ET.", "Gates open at 6:00 AM and 6:00 PM ET for two hours. Matches are first to 10 points, win by two. Three losses end a run; leaving also counts as a loss.", "Each gate includes one free retry. Paid re-entry costs 2,000 Gems. Your leaderboard score keeps all Challenger Tokens earned across your runs.", "Spend tokens in the limited-stock Tournament Shop before November 7, 2026 at 10:30 AM ET. Tokens reset with the next tournament."] },
  { title: "Kijo return", items: ["Kijo returns for a limited window from October 24 until November 7, 2026 at 11:30 AM ET."] },
  { title: "Mamori adjustments", items: ["Perfect Parry now launches opponents in a short arc in the direction of the parried ball, instead of pushing them flat along the floor.", "Another version of the snake-jump bug has been fixed."] },
  { title: "2× Lucky event: October 24–26", items: ["The event runs from October 24, 2026 at 11:30 AM ET to October 26, 2026 at 11:30 AM ET.", "Secret Style/Ability chances increase from 0.5% to 1%, and Secret pity drops from 200 to 100 during this window."] },
  { title: "Update-day spin handout — ended", items: ["The October 24 handout ran from 10:30 AM to 12:30 PM ET, with lucky spins every 10 minutes and 12 lucky spins in total."] },
  { title: "Three new codes", items: ["UPDATE_93: 5 Lucky Style Spins.", "CURSED: 5 Lucky Style Spins.", "TOURNAMENT: 5 Lucky Ability Spins.", "This batch offers 10 Lucky Style Spins and 5 Lucky Ability Spins. See the codes page for current status and redemption steps."] },
];

export const mamoriMastery = [
  { level: 1, name: "Perfect Parry", detail: "Unlock a tighter-timed parry that returns the ball with more impact and gravity and launches opponents in a short arc in the direction of the parried ball." },
  { level: 2, name: "Speed boost", detail: "+15% Speed." },
  { level: 3, name: "Parry Dash", detail: "Hold W during a Charge toward your team’s ball to guarantee a Perfect Parry." },
  { level: 4, name: "Block boost", detail: "+10% Block." },
  { level: 5, name: "Iron Reflexes", detail: "Parry and Perfect Parry timing windows are 15% longer." },
];

export const update92Sections = [
  { title: "New style: Mamori", items: ["Mamori is a middle blocker built around timed parries. Block as the ball arrives to return it and knock back opponents in front of you. Parry works on either team’s ball.", "Use Special while airborne to Charge toward the ball, with a 3.5-second cooldown. Early contact triggers a Perfect Parry; late contact pops the ball up on your side. Hold S for a pop-up to yourself.", "Five Mastery levels add Perfect Parry, +15% Speed, Parry Dash, +10% Block, and 15% longer parry windows."] },
  { title: "2× Lucky event: October 17–19", items: ["The event runs from October 17, 2026 at 11:30 AM ET to October 19, 2026 at 11:30 AM ET.", "During this window, Secret Style/Ability chances rise from 0.5% to 1%, and Secret pity drops from 200 to 100. These changes apply to Secret rewards."] },
  { title: "Update-day spin handout — ended", items: ["The October 17 handout ran from 10:30 AM to 12:30 PM ET, with lucky spins every 10 minutes and 12 lucky spins in total."] },
  { title: "Three new codes", items: ["UPDATE_92: 6 Lucky Style Spins.", "MAMORI: 7 Lucky Style Spins.", "PARRY: 5 Lucky Ability Spins.", "This batch offers 13 Lucky Style Spins and 5 Lucky Ability Spins. Check the codes page for current status and redemption steps."] },
];

export const update91Sections = [
  { title: "Instant replays", items: ["After each point, a replay vote appears for a few seconds. If most players in the match vote yes, the point replays with a cinematic camera.", "Click or tap Replay, or press Z to vote. You can change the key under Replay Vote in your keybind settings.", "At the end of each match, a highlight reel starts with the MVP’s winning points."] },
  { title: "2× Lucky event: October 10–12", items: ["The announced event runs from October 10, 2026 at 11:30 AM ET to October 12, 2026 at 11:30 AM ET.", "During this window, Secret Style/Ability chances increase from 0.5% to 1%, and Secret pity drops from 200 to 100."] },
  { title: "Update-day spin handout — ended", items: ["The October 10 handout ran from 10:30 AM to 12:30 PM ET, with lucky spins every 10 minutes and 12 lucky spins in total."] },
];

export const jinkoMasteryRewards = [
  "Jinko Juggle Emote (uses owned balls)",
  "3 Lucky Style Spins",
  "6 Lucky Style Spins",
  "Jinko Cooked Player Card",
  "JINKO Title",
];

export const update90Sections = [
  { title: "Jinko return and Mastery", items: ["Jinko’s Update 90 return ran from October 3 to October 17, 2026. Complete quests with Jinko to unlock Mastery rewards.", ...jinkoMasteryRewards.map((reward, index) => `Level ${index + 1}: ${reward}`)] },
  { title: "Skeleton Bundle", items: ["1,299 Robux; available until October 17, 2026.", "Includes the Rattling Jaw Ball, Skeleton Grab Score Effect, Shield Bash Emote, and Skeleton Player Card.", "The Skeleton Grab Score Effect makes a skeleton hand grab the player closest to the ball."] },
  { title: "Style and Ability slot rework", items: ["Buy slots with Gems from the slot menu. The cap is now 100 Style slots and 100 Ability slots (previously 20 and 6).", "Slot prices: 3rd — 20 Gems; 4th — 100; 5th — 250; 6th — 370; 7th — 750; 8th — 1,000; 9th and later — 1,250 each.", "Your styles, abilities, slot locks, and owned slot gamepasses carry over. Empty gaps between slots have been closed.", "Gift a Style or Ability slot to a friend for 199 Robux. Old slot gamepasses are no longer sold."] },
  { title: "2× Lucky event: October 3–5", items: ["Runs from October 3 at 11:30 AM ET to October 5, 2026 at 11:30 AM ET.", "During this event, Secret pity drops from 200 to 100 and Secret Style/Ability chances increase from 0.5% to 1%."] },
  { title: "Update-day spin handout", items: ["The October 3 handout ran from 10:30 AM to 12:30 PM ET, with lucky spins every 10 minutes and 12 lucky spins in total. This handout has ended."] },
];

export const pageFreshness: PageFreshness = {
  siteLastUpdated: christmasReturns.updated,
  siteLastUpdatedIso: "2026-12-25T21:38:51.094Z",
  officialDataLastSynced: currentGameState.officialActivity?.observedAt ?? currentGameState.lastVerified,
  updateTrackerLastUpdated: christmasReturns.updated,
  codesLastChecked: automatedCheckedAt(christmasReturns.updated),
  tierListLastUpdated: "July 27, 2026 community snapshot",
  tradingLastUpdated: "July 27, 2026 availability-history review",
  pityLastUpdated: update101.lastVerified,
};

// Codes-specific editorial dates, independent of game release dates and site-wide edits.
// contentUpdatedAt: substantive Codes data write, separate from announcement review.
// Update only after a substantive Codes edit, never on builds or metadata-only changes.
// Verification records currently have day precision; do not invent a midnight review time.
export const codesPageFreshness = {
  contentUpdatedAt: automatedContentUpdatedAt("2026-12-25T21:38:51.094Z"),
  verifiedAt: pageFreshness.codesLastChecked,
};

export const mainQueryChips: QueryChip[] = [
  { label: "Codes", href: "/codes" },
  { label: "Styles", href: "/styles" },
  { label: "Tier List", href: "/tier-list/styles" },
  { label: "Official Discord", href: "/guides/discord" },
  { label: "Ranks", href: "/guides/ranks" },
  { label: "Controls", href: "/guides/controls" },
  { label: "Pity", href: "/guides/pity-system" },
  { label: "Next Update", href: "/next-update" },
  { label: "Patch Notes", href: "/updates" },
  { label: "Return Dates", href: "/style-return-dates" },
];

export const trendingQueryChips: QueryChip[] = [
  { label: "codes today", href: "/codes" },
  { label: "next update", href: "/next-update" },
  { label: "official discord", href: "/guides/discord" },
  { label: "weekly update", href: "/next-update" },
  { label: "patch diff", href: "/patch-diff" },
  { label: "pity system", href: "/guides/pity-system" },
  { label: "style tier list", href: "/tier-list/styles" },
];

// Source review only: no in-game redemption test or original announcement verified.
const currentCodeSources = [
  { label: "Beebom", url: "https://beebom.com/haikyuu-legends-codes/" },
  { label: "MrGuider", url: "https://www.mrguider.org/roblox/volleyball-legends-codes/" },
];

export const update90Codes: CodeEntry[] = [
  { code: "UPDATE_90", reward: "5 Lucky Style Spins" },
  { code: "SKELETON_BUNDLE", reward: "5 Lucky Style Spins" },
  { code: "JINX", reward: "5 Lucky Ability Spins" },
  { code: "SLOT_REWORK", reward: "100 Gems" },
].map((entry): CodeEntry => ({
  ...entry, releaseDate: "October 3, 2026", status: "Officially announced",
  availability: "Active", sourceTier: "Official", lastChecked: "October 3, 2026",
  sourceNote: "Code and reward checked against the official Update 90 Discord announcement in screenshots supplied by the site owner. Not tested in-game.",
}));

const update94Codes: CodeEntry[] = [
  { code: "UPDATE_94", reward: "5 Lucky Style Spins" },
  { code: "TSO_RETURNS", reward: "5 Lucky Style Spins" },
  { code: "VAMPIRES", reward: "5 Lucky Ability Spins" },
].map((entry): CodeEntry => ({
  ...entry, releaseDate: update94.releasedAt, status: "Officially announced",
  availability: "Active", sourceTier: "Official", lastChecked: update94.lastVerified,
  sourceNote: "Code and reward checked against official Update 94 Discord announcement screenshots supplied by the site owner. Not tested in-game.",
}));

const update91Codes: CodeEntry[] = [
  { code: "UPDATE_91", reward: "5 Lucky Style Spins" },
  { code: "REPLAYS", reward: "5 Lucky Style Spins" },
  { code: "MVP", reward: "5 Lucky Ability Spins" },
].map((entry): CodeEntry => ({
  ...entry, releaseDate: update91.releasedAt, status: "Officially announced",
  availability: "Active", sourceTier: "Official", lastChecked: update91.lastVerified,
  sourceNote: "Code and reward checked against the official Update 91 announcement supplied by the site owner. Not tested in-game.",
}));

const baselineActiveCodes: CodeEntry[] = [...update94Codes, ...update91Codes];

const baselinePreviousCodes: CodeEntry[] = [
  ...update90Codes.map((entry): CodeEntry => ({ ...entry, status: "Needs verification", availability: "Unconfirmed" })),
  {
    code: "UPDATE_89",
    reward: "5 Lucky Style Spins",
    releaseDate: "September 26, 2026",
    status: "Needs verification",
    availability: "Unconfirmed",
    sourceTier: "Community",
    lastChecked: "September 29, 2026",
    sourceNote: "Beebom and MrGuider list this code as active with the same reward. Sources reviewed September 29, 2026; not tested in-game. September 26 is the sources' reported release date.",
    sources: currentCodeSources,
  },
  {
    code: "WE_CURSED",
    reward: "5 Lucky Style Spins",
    releaseDate: "September 26, 2026",
    status: "Needs verification",
    availability: "Unconfirmed",
    sourceTier: "Community",
    lastChecked: "September 29, 2026",
    sourceNote: "Beebom and MrGuider list this code as active with the same reward. Sources reviewed September 29, 2026; not tested in-game. September 26 is the sources' reported release date.",
    sources: currentCodeSources,
  },
  {
    code: "SKELETON",
    reward: "5 Lucky Ability Spins",
    releaseDate: "September 26, 2026",
    status: "Needs verification",
    availability: "Unconfirmed",
    sourceTier: "Community",
    lastChecked: "September 29, 2026",
    sourceNote: "Beebom and MrGuider list this code as active with the same reward. Sources reviewed September 29, 2026; not tested in-game. September 26 is the sources' reported release date.",
    sources: currentCodeSources,
  },
];

const baselineExpiredCodes: ExpiredCodeEntry[] = [
  // Internal archive evidence for the following Update 82 records:
  // Explicitly listed as expired by Beebom and MrGuider on September 29, 2026. Historical reward matches MrGuider and GamesRadar; not tested in-game.
  { code: "UPDATE_82", reward: "5 Lucky Style Spins", releaseDate: "August 8, 2026", expiredNote: "Released with Update 82." },
  { code: "ROKETTO", reward: "5 Lucky Style Spins", releaseDate: "August 8, 2026", expiredNote: "Released with Update 82." },
  { code: "JETPACK", reward: "5 Lucky Ability Spins", releaseDate: "August 8, 2026", expiredNote: "Released with Update 82." },
  // Internal archive evidence for the following Update 81 records:
  // Moved out of current code lists by multiple public trackers after the Update 82 code cluster appeared.
  { code: "UPDATE_81", reward: "5 Lucky Style Spins", releaseDate: "August 1, 2026", expiredNote: "Released with Update 81." },
  { code: "LEAD_FEET_AGAIN", reward: "5 Lucky Style Spins", releaseDate: "August 1, 2026", expiredNote: "Released with Update 81." },
  { code: "KNEE_SLIDE", reward: "5 Lucky Ability Spins", releaseDate: "August 1, 2026", expiredNote: "Released with Update 81." },
  // Archive review (2026-10-01): UPDATE_80, HIDARI_FINALLY, and ENCHO_NERF
  // are explicitly listed as expired by both sources below. This supersedes
  // the August 3 conflicting tracker note; no in-game redemption was tested.
  // https://beebom.com/haikyuu-legends-codes/
  // https://www.mrguider.org/roblox/volleyball-legends-codes/
  { code: "UPDATE_80", reward: "5 Lucky Style Spins", releaseDate: "July 25, 2026", expiredNote: "Released with Update 80." },
  { code: "HIDARI_FINALLY", reward: "5 Lucky Style Spins", releaseDate: "July 25, 2026", expiredNote: "Released with Update 80." },
  { code: "ENCHO_NERF", reward: "5 Lucky Ability Spins", releaseDate: "July 25, 2026", expiredNote: "Released with Update 80." },
  // Historical maintenance note for Update 79: Superseded by the Update 80 code cluster.
  // Retained for reference only; not evidence of an exact expiration date.
  { code: "UPDATE_79", reward: "5 Lucky Style Spins", releaseDate: "July 18, 2026", expiredNote: "Released with Update 79." },
  { code: "SEASON_17", reward: "5 Lucky Style Spins", releaseDate: "July 18, 2026", expiredNote: "Released with Update 79." },
  { code: "FESTIVAL_UPD", reward: "5 Lucky Ability Spins", releaseDate: "July 18, 2026", expiredNote: "Released with Update 79." },
  // Historical maintenance note for Update 78: Expired before Update 80.
  // Retained for reference only; not evidence of an exact expiration date.
  { code: "UPDATE_78", reward: "5 Lucky Style Spins", releaseDate: "July 11, 2026", expiredNote: "Released with Update 78." },
  { code: "LEADERBOARD", reward: "5 Lucky Style Spins", releaseDate: "July 11, 2026", expiredNote: "Released with Update 78." },
  { code: "NEW_PACK", reward: "5 Lucky Ability Spins", releaseDate: "July 11, 2026", expiredNote: "Released with Update 78." },
  // Historical maintenance note for Update 77: Expired before Update 80.
  // Retained for reference only; not evidence of an exact expiration date.
  { code: "UPDATE_77", reward: "5 Lucky Style Spins", releaseDate: "July 4, 2026", expiredNote: "Released with Update 77." },
  { code: "RIKU", reward: "5 Lucky Style Spins", releaseDate: "July 4, 2026", expiredNote: "Released with Update 77." },
  { code: "HOLO_WALLS", reward: "5 Lucky Ability Spins", releaseDate: "July 4, 2026", expiredNote: "Released with Update 77." },
  { code: "UPDATE_76", reward: "5 Lucky Style Spins", releaseDate: "June 27, 2026", expiredNote: "Encho return update." },
  { code: "ENCHO_RETURNS", reward: "5 Lucky Style Spins", releaseDate: "June 27, 2026", expiredNote: "Encho return update." },
  { code: "BALANCE_76", reward: "5 Lucky Ability Spins", releaseDate: "June 27, 2026", expiredNote: "Encho return update." },
  { code: "UPDATE_75", reward: "5 Lucky Style Spins", releaseDate: "June 20, 2026", expiredNote: "Kijo return update." },
  { code: "SPECTATING", reward: "5 Lucky Style Spins", releaseDate: "June 20, 2026", expiredNote: "Kijo return update." },
  { code: "SHOW_OFF", reward: "5 Lucky Ability Spins", releaseDate: "June 20, 2026", expiredNote: "Kijo return update." },
  { code: "UPDATE_72", reward: "5 Lucky Style Spins", releaseDate: "May 30, 2026", expiredNote: "Feiko return update." },
  { code: "NEW_MAP", reward: "5 Lucky Style Spins", releaseDate: "May 30, 2026", expiredNote: "Feiko return update." },
  { code: "SUMMER_DELUXE", reward: "5 Lucky Ability Spins", releaseDate: "May 30, 2026", expiredNote: "Feiko return update." },
  { code: "UPDATE_69", reward: "5 Lucky Style Spins", releaseDate: "May 9, 2026", expiredNote: "Lead Feet return update." },
  { code: "RICOCHET_TOURNEY", reward: "5 Lucky Style Spins", releaseDate: "May 9, 2026", expiredNote: "Lead Feet return update." },
  { code: "BALANCE_CHANGES", reward: "5 Lucky Ability Spins", releaseDate: "May 9, 2026", expiredNote: "Lead Feet return update." },
  { code: "UPDATE_65", reward: "5 Lucky Style Spins", releaseDate: "April 11, 2026", expiredNote: "Historical Season 14 code." },
  { code: "SEASON_14", reward: "5 Lucky Style Spins", releaseDate: "April 11, 2026", expiredNote: "Historical Season 14 code." },
  { code: "EASTER_UPDATE", reward: "5 Lucky Ability Spins", releaseDate: "April 11, 2026", expiredNote: "Historical Season 14 code." },
  { code: "UPDATE_60", reward: "5 Lucky Style Spins", releaseDate: "March 7, 2026", expiredNote: "Released with Update 60 (Kijo)." },
  { code: "KIJO", reward: "5 Lucky Style Spins", releaseDate: "March 7, 2026", expiredNote: "Launch code for the Kijo limited Secret." },
  { code: "SUPER_TILTS", reward: "5 Lucky Ability Spins", releaseDate: "March 7, 2026", expiredNote: "Teased the new Super Tilt mechanic." },
  { code: "UPDATE_59", reward: "5 Lucky Style Spins", releaseDate: "March 1, 2026", expiredNote: "Update 59 (Taichou 2026, Duels)." },
  { code: "TAICHOU_2026", reward: "5 Lucky Style Spins", releaseDate: "March 1, 2026" },
  { code: "DUELS", reward: "5 Lucky Ability Spins", releaseDate: "March 1, 2026", expiredNote: "Celebrated the 1v1 Duels mode." },
  { code: "UPDATE_58", reward: "5 Lucky Style Spins", releaseDate: "February 22, 2026" },
  { code: "RONIN", reward: "5 Lucky Style Spins", releaseDate: "February 22, 2026", expiredNote: "Launch code for Ronin." },
  { code: "THUNDER_SPIKE", reward: "5 Lucky Ability Spins", releaseDate: "February 22, 2026" },
  { code: "UPDATE_56", reward: "5 Lucky Style Spins", releaseDate: "February 7, 2026", expiredNote: "Update 56 (Jinko Return, Lead Feet)." },
  { code: "LEAD_FEET", reward: "5 Lucky Ability Spins", releaseDate: "February 7, 2026" },
  { code: "LIMITED_ABILITY", reward: "5 Lucky Ability Spins", releaseDate: "February 7, 2026" },
];

export const { activeCodes, previousCodes, expiredCodes } = mergeAutomatedCodes(baselineActiveCodes, baselinePreviousCodes, baselineExpiredCodes);

export const featuredStyles: StyleEntry[] = [
  {
    slug: "hidari",
    name: "Hidari",
    rarity: "Secret",
    role: "Spiker",
    communityTier: "S",
    summary: "Limited Secret spiker focused on front-row attacking pressure.",
    signature: "A high-pressure spiker profile built for players choosing between a featured limited banner and saving their spins.",
    whyPlayersSearch: "Hidari focuses on front-row attack pressure. Compare its offense and mobility with your current spiker before spending spins.",
    availability: "A documented limited return began with Update 80 on July 25, 2026. This historical record does not confirm current availability.",
    sourceTier: "Community",
    bestAbilities: ["redirection-jump", "shield-breaker", "lead-feet"],
    bestRoles: ["Spiker"],
    searchTerms: ["hidari volleyball legends", "hidari return", "is hidari worth it volleyball legends"],
    scores: { offense: 9, control: 7, defense: 4, mobility: 7, difficulty: 7 },
  },
  {
    slug: "encho",
    name: "Encho",
    rarity: "Evo",
    role: "All-Rounder",
    communityTier: "S",
    summary: "The game's first-ever Evo rarity style. An All-Rounder with the Stretch mechanic that extends arms mid-air for a larger hitbox on blocks, spikes, serves and sets.",
    signature: "Stretch: arms extend mid-air to dramatically enlarge the active hitbox, letting Encho reach balls no other style can touch.",
    whyPlayersSearch: "Encho uses Stretch to extend its reach on blocks, spikes, serves, and sets. Its return history and balance changes are listed separately below.",
    availability: "Limited Evo style. Its most recently documented return was Update 76 (June 27, 2026); Update 80 later changed its balance. A future banner has not been announced.",
    sourceTier: "Community",
    bestAbilities: ["redirection-jump", "magnetic-pull", "divine-strength"],
    bestRoles: ["All-Rounder", "Blocker", "Spiker"],
    searchTerms: ["encho volleyball legends", "encho stats", "encho evo rarity", "how to get encho", "is encho still obtainable"],
    scores: { offense: 9, control: 9, defense: 9, mobility: 7, difficulty: 8 },
    stats: { Block: 90, Bump: 80, Dive: 75, Jump: 95, Serve: 85, Set: 80, Speed: 65, Spike: 90, Tilt: 80 },
  },
  {
    slug: "twins",
    name: "Twins",
    rarity: "Secret",
    role: "All-Rounder",
    communityTier: "S",
    summary: "A limited Secret style that switches between Akuto and Okuro.",
    signature: "Switch between Akuto for serving and setting, and Okuro for spiking and blocking. Akuto can use back tilt on a serve to perform a Float Serve.",
    whyPlayersSearch: "Choose Twins if you want to switch between serving/setting and spiking/blocking roles. Practice the two forms separately.",
    availability: "Update 96 extended the announced window to November 21, 2026 at 11:30 AM ET.",
    sourceTier: "Community",
    bestAbilities: ["team-spirit", "lead-feet", "redirection-jump"],
    bestRoles: ["All-Rounder", "Spiker", "Setter", "Blocker"],
    searchTerms: ["twins volleyball legends", "twins return", "twins stats", "when do twins come back volleyball legends"],
    scores: { offense: 9, control: 8, defense: 7, mobility: 8, difficulty: 8 },
  },
  {
    slug: "kijo",
    name: "Kijo",
    rarity: "Secret",
    role: "Spiker",
    communityTier: "S",
    summary: "High-skill secret spiker built around charged super tilts and explosive point-ending pressure.",
    signature: "Hold a tilt direction to charge a super tilt that sends the ball much farther left or right.",
    whyPlayersSearch: "Kijo rewards precise tilt timing. Charging different directions helps you attack around blockers.",
    availability: "Kijo’s Update 93 return ended November 7, 2026 at 11:30 AM ET. A new return date has not been announced.",
    sourceTier: "Community",
    bestAbilities: ["lead-feet", "redirection-jump", "shield-breaker"],
    bestRoles: ["Spiker"],
    searchTerms: ["kijo volleyball legends", "kijo stats", "kijo vbl"],
    scores: { offense: 10, control: 8, defense: 3, mobility: 8, difficulty: 9 },
    stats: { Block: 0, Jump: 100, Speed: 70, Bump: 40, Serve: 80, Set: 20, Spike: 100, Dive: 70, Tilt: 100 },
  },
  {
    slug: "jinko",
    name: "Jinko",
    rarity: "Secret",
    role: "Spiker",
    communityTier: "S",
    summary: "Curve-focused Secret spiker that bends serves and spikes into angled lanes.",
    signature: "Tilt in different directions to add curve, backspin, or float behavior to serves and spikes.",
    whyPlayersSearch: "Jinko adds curve to serves and spikes, helping you send the ball into angled lanes.",
    availability: christmasReturns.nextWindow,
    sourceTier: "Community",
    bestAbilities: ["curve-spike", "lead-feet", "redirection-jump"],
    bestRoles: ["Spiker", "All-Rounder"],
    searchTerms: ["jinko volleyball legends", "jinko stats volleyball legends", "how to use jinko volleyball legends"],
    scores: { offense: 9, control: 9, defense: 5, mobility: 4, difficulty: 8 },
    stats: { Block: 50, Bump: 50, Dive: 50, Jump: 100, Serve: 100, Set: 40, Speed: 30, Spike: 100, Tilt: 100 },
  },
  {
    slug: "ronin",
    name: "Ronin",
    rarity: "Ultra",
    role: "Spiker",
    communityTier: "S",
    summary: "Power-hitter ultra style with mastery scaling and some of the cleanest raw spike pressure in the game.",
    signature: "Hold click to charge a super spike, then unlock a stronger knockback version at higher mastery.",
    whyPlayersSearch: "Ronin suits players who prefer charged spikes and direct attacking pressure, with additional benefits from Mastery.",
    availability: "Usually handled as a limited Ultra banner during its featured update window.",
    sourceTier: "Community",
    bestAbilities: ["shield-breaker", "boom-jump", "redirection-jump"],
    bestRoles: ["Spiker"],
    searchTerms: ["ronin volleyball legends", "volleyball legends ronin", "ronin stats volleyball legends"],
    scores: { offense: 10, control: 5, defense: 4, mobility: 5, difficulty: 6 },
    stats: { Block: 40, Jump: 100, Speed: 40, Bump: 40, Serve: 80, Set: 40, Spike: 100, Dive: 40 },
  },
  {
    slug: "kyamo",
    name: "Kyamo",
    rarity: "Godly",
    role: "Setter",
    communityTier: "A",
    summary: "Classic setter pick with elite set quality and enough serve pressure to stay relevant in ranked.",
    signature: "Fast, reliable sets plus enough movement to keep plays stable in 2v2 and 4v4 queues.",
    whyPlayersSearch: "Kyamo suits a setter who wants reliable setups while still contributing serve pressure.",
    availability: "Permanent Godly pool in most community references, with timeskip versions rotating separately.",
    sourceTier: "Community",
    bestAbilities: ["zero-gravity-set", "magnetic-pull", "steel-block"],
    bestRoles: ["Setter"],
    searchTerms: ["kyamo volleyball legends", "timeskip kyamo", "best setter volleyball legends"],
    scores: { offense: 5, control: 10, defense: 7, mobility: 7, difficulty: 5 },
    stats: { Block: 80, Bump: 45, Dive: 70, Jump: 80, Serve: 80, Set: 100, Speed: 70, Spike: 50 },
  },
  {
    slug: "kisuki",
    name: "Kisuki",
    rarity: "Secret",
    role: "Libero",
    communityTier: "S",
    summary: "Receive-focused Secret style with a charged dive for recovering difficult balls.",
    signature: "Charge a super dive that can cover almost the entire court while also increasing dive hitbox size.",
    whyPlayersSearch: "Kisuki focuses on receiving and recovering difficult balls with its speed and dive coverage.",
    availability: "Community pages describe Kisuki as one of the permanent secret styles.",
    sourceTier: "Community",
    bestAbilities: ["steel-block", "magnetic-pull", "lead-feet"],
    bestRoles: ["Libero", "Setter"],
    searchTerms: ["kisuki volleyball legends", "kisuki stats volleyball legends", "best libero volleyball legends"],
    scores: { offense: 4, control: 9, defense: 10, mobility: 10, difficulty: 7 },
    stats: { Block: 20, Bump: 100, Dive: 250, Jump: 70, Serve: 75, Set: 100, Speed: 100, Spike: 45 },
  },
  {
    slug: "feiko",
    name: "Feiko",
    rarity: "Secret",
    role: "Setter",
    communityTier: "A",
    summary: "Aggressive setter that turns dump plays into a real scoring threat instead of pure support.",
    signature: "Swap between normal jump sets and fast, high-gravity dump sets that fall sharply into open space.",
    whyPlayersSearch: "Feiko lets a setter alternate between setting for teammates and attacking open space with dump sets.",
    availability: "Limited Secret. Update 99 announces Feiko’s return until December 19, 2026 at 11:30 AM ET. Check the current Style pool before rolling.",
    sourceTier: "Community",
    bestAbilities: ["zero-gravity-set", "lead-feet", "magnetic-pull"],
    bestRoles: ["Setter", "All-Rounder"],
    searchTerms: ["feiko volleyball legends", "feiko stats volleyball legends", "secret setter volleyball legends"],
    scores: { offense: 6, control: 10, defense: 5, mobility: 8, difficulty: 8 },
    stats: { Block: 20, Jump: 100, Speed: 80, Bump: 30, Serve: 80, Spike: 40, Dive: 60, Set: 100 },
  },
  {
    slug: "sanju",
    name: "Sanju",
    rarity: "Secret",
    role: "Spiker",
    communityTier: "S",
    summary: "Tilt-heavy secret hitter that rewards fast reads, precise timing, and creative angle manipulation.",
    signature: "Mid-air tilt control lets Sanju reshape spike paths and punish blockers who commit too early.",
    whyPlayersSearch: "Sanju combines movement with tilt control for players who like changing attack angles.",
    availability: "Often discussed as one of the permanent secret styles in community resources.",
    sourceTier: "Community",
    bestAbilities: ["curve-spike", "redirection-jump", "shield-breaker"],
    bestRoles: ["Spiker"],
    searchTerms: ["sanju volleyball legends", "sanju stats volleyball legends", "best spiker volleyball legends"],
    scores: { offense: 9, control: 8, defense: 4, mobility: 10, difficulty: 8 },
    stats: { Block: 50, Bump: 40, Dive: 50, Jump: 100, Serve: 90, Set: 40, Speed: 100, Spike: 90, Tilt: 100 },
  },
  {
    slug: "yogan",
    name: "Yogan",
    rarity: "Secret",
    role: "All-Rounder",
    communityTier: "A",
    summary: "A Secret style with a Rage meter for a temporary power increase.",
    signature: "Touches and dives build Rage for a temporary power increase.",
    whyPlayersSearch: "Yogan rewards careful rage management when switching between attack and defense.",
    availability: "Community sources usually treat Yogan as a limited return style.",
    sourceTier: "Community",
    bestAbilities: ["lead-feet", "shield-breaker", "boom-jump"],
    bestRoles: ["All-Rounder", "Spiker"],
    searchTerms: ["yogan volleyball legends", "yogan stats volleyball legends", "rage mode volleyball legends"],
    scores: { offense: 8, control: 6, defense: 6, mobility: 6, difficulty: 8 },
    stats: { Block: 50, Bump: 45, Dive: 55, Jump: 100, Serve: 75, Set: 55, Speed: 45, Spike: 85 },
  },
  {
    slug: "okazu",
    name: "Okazu",
    rarity: "Godly",
    role: "Setter",
    communityTier: "A",
    summary: "Godly setter-server hybrid with premium serve and set numbers for players who like tempo control.",
    signature: "One of the cleanest serve-setting packages below the secret tier, especially for organized teams.",
    whyPlayersSearch: "Okazu combines serving and setting for players who want to control the pace of a rally.",
    availability: "Permanent Godly style according to community wiki pages.",
    sourceTier: "Community",
    bestAbilities: ["zero-gravity-set", "curve-spike", "magnetic-pull"],
    bestRoles: ["Setter"],
    searchTerms: ["okazu volleyball legends", "okazu stats volleyball legends", "oigawa volleyball legends"],
    scores: { offense: 5, control: 9, defense: 6, mobility: 5, difficulty: 5 },
    stats: { Block: 90, Bump: 40, Dive: 45, Jump: 100, Serve: 100, Set: 90, Speed: 50, Spike: 40 },
  },
  {
    slug: "uchikai",
    name: "Uchikai",
    rarity: "Legendary",
    role: "Spiker",
    communityTier: "B",
    summary: "High-spike legendary with straightforward offense and a very clear front-row identity for players climbing out of the early game.",
    signature: "One of the cleanest pure-spike stat packages in the Legendary pool, with enough jump to stay threatening at the net.",
    whyPlayersSearch: "Uchikai offers straightforward front-row offense. Compare its support and movement with your preferred role before replacing it.",
    availability: "Permanent Legendary pool in community sources.",
    sourceTier: "Community",
    bestAbilities: ["boom-jump", "shield-breaker", "redirection-jump"],
    bestRoles: ["Spiker", "Blocker"],
    searchTerms: ["uchikai volleyball legends", "uchikai stats volleyball legends", "best legendary spiker volleyball legends"],
    scores: { offense: 8, control: 3, defense: 5, mobility: 5, difficulty: 4 },
    stats: { Block: 50, Bump: 40, Dive: 50, Jump: 70, Serve: 50, Set: 40, Speed: 50, Spike: 100 },
  },
  {
    slug: "kyoshin",
    name: "Kyoshin",
    rarity: "Legendary",
    role: "Libero",
    communityTier: "B",
    summary: "Kyoshin, formerly Kosumi, is a Legendary receiver with supporting sets. Choose it for rally control rather than direct attacking pressure.",
    signature: "Safe ball control and rally extension, especially for newer players learning rotation discipline.",
    whyPlayersSearch: "Kyoshin focuses on defensive touches and rally support, with less emphasis on scoring.",
    availability: "Permanent Legendary pool in community references.",
    sourceTier: "Community",
    bestAbilities: ["steel-block", "magnetic-pull", "lead-feet"],
    bestRoles: ["Libero", "Setter"],
    searchTerms: ["kyoshin volleyball legends", "kyoshin stats volleyball legends", "kosumi volleyball legends"],
    scores: { offense: 2, control: 7, defense: 7, mobility: 5, difficulty: 3 },
    stats: { Block: 70, Bump: 100, Dive: 95, Jump: 75, Serve: 20, Set: 85, Speed: 50, Spike: 35 },
  },
  {
    slug: "yokai",
    name: "Yokai",
    rarity: "Legendary",
    role: "All-Rounder",
    communityTier: "B",
    summary: "Fast flex pick that thrives on movement and floor coverage more than raw serve pressure.",
    signature: "High speed lets Yokai cover transitions and chase second-ball opportunities all match long.",
    whyPlayersSearch: "Yokai suits players who use speed to cover the court and recover between attacks.",
    availability: "Permanent Legendary pool in community lists.",
    sourceTier: "Community",
    bestAbilities: ["magnetic-pull", "lead-feet", "boom-jump"],
    bestRoles: ["All-Rounder", "Libero"],
    searchTerms: ["yokai volleyball legends", "yokai stats volleyball legends"],
    scores: { offense: 5, control: 6, defense: 7, mobility: 10, difficulty: 5 },
    stats: { Speed: 100, Bump: 85, Dive: 85 },
  },
  {
    slug: "kozei",
    name: "Kozei",
    rarity: "Legendary",
    role: "Spiker",
    communityTier: "B",
    summary: "Straightforward legendary hitter with enough jump, block, and serve to carry casual queues.",
    signature: "Big first-contact stats make Kozei a comfortable bridge between beginner pulls and true endgame styles.",
    whyPlayersSearch: "Kozei offers a mix of attacking, serving, and blocking for players learning front-row play.",
    availability: "Permanent Legendary pool in community tier lists.",
    sourceTier: "Community",
    bestAbilities: ["boom-jump", "steel-block", "curve-spike"],
    bestRoles: ["Spiker", "Blocker"],
    searchTerms: ["kozei volleyball legends", "kozei stats volleyball legends"],
    scores: { offense: 7, control: 4, defense: 6, mobility: 6, difficulty: 4 },
    stats: { Jump: 100, Block: 70, Serve: 80, Spike: 80 },
  },
  {
    slug: "azmei",
    name: "Azmei",
    rarity: "Legendary",
    role: "Spiker",
    communityTier: "B",
    summary: "High-serve, high-spike legendary that is easier to pilot than most secrets and ultras.",
    signature: "Simple pressure package: big serve, hard contact, and enough offense to punish weaker ranked lobbies.",
    whyPlayersSearch: "Azmei focuses on serving and spiking with a straightforward attacking playstyle.",
    availability: "Permanent Legendary pool in community lists.",
    sourceTier: "Community",
    bestAbilities: ["boom-jump", "curve-spike", "shield-breaker"],
    bestRoles: ["Spiker"],
    searchTerms: ["azmei volleyball legends", "azmei stats volleyball legends"],
    scores: { offense: 8, control: 4, defense: 4, mobility: 5, difficulty: 4 },
    stats: { Spike: 90, Serve: 90, Bump: 50 },
  },
  {
    slug: "sagumi",
    name: "Sagumi",
    rarity: "Common",
    role: "All-Rounder",
    communityTier: "B",
    summary: "Balanced common style that gives beginners a playable mix of set, spike, and serve without forcing one narrow role.",
    signature: "A clean all-round stat spread that makes Sagumi one of the easiest early styles to learn match flow with.",
    whyPlayersSearch: "Sagumi gives new players a starting point for learning positioning and consistent touches.",
    availability: "Permanent Common pool in community-tracked style directories.",
    sourceTier: "Community",
    bestAbilities: ["super-sprint", "boom-jump", "team-spirit"],
    bestRoles: ["All-Rounder", "Setter"],
    searchTerms: ["sagumi volleyball legends", "best common style volleyball legends", "saguwuru volleyball legends"],
    scores: { offense: 5, control: 7, defense: 5, mobility: 5, difficulty: 2 },
    stats: { Block: 50, Bump: 45, Dive: 55, Jump: 50, Serve: 50, Set: 75, Speed: 45, Spike: 70 },
  },
  {
    slug: "yachikusai",
    name: "Yachikusai",
    rarity: "Common",
    role: "All-Rounder",
    communityTier: "C",
    summary: "Serve-leaning common style that helps early players win cheap points before they have real endgame tools.",
    signature: "Its easiest value comes from simple serve pressure rather than flashy combo routes or advanced playmaking.",
    whyPlayersSearch: "Yachikusai focuses on serve pressure while you practice the rest of your game.",
    availability: "Permanent Common pool in community references.",
    sourceTier: "Community",
    bestAbilities: ["super-sprint", "team-spirit", "boom-jump"],
    bestRoles: ["All-Rounder", "Spiker"],
    searchTerms: ["yachikusai volleyball legends", "yamegushi volleyball legends", "best serve style volleyball legends"],
    scores: { offense: 5, control: 4, defense: 4, mobility: 5, difficulty: 2 },
    stats: { Block: 50, Bump: 70, Dive: 50, Jump: 75, Serve: 75, Set: 30, Speed: 50, Spike: 40 },
  },
  {
    slug: "sagafura",
    name: "Sagafura",
    rarity: "Legendary",
    role: "Setter",
    communityTier: "B",
    summary: "Sazuroku, formerly Sagafura, is a Legendary receiver and setter. Its support-focused kit helps keep rallies going.",
    signature: "High set and bump stats make it a clean bridge between budget styles and the premium Kyamo line.",
    whyPlayersSearch: "Sazuroku suits support players who prioritize sets, receives, and movement.",
    availability: "Permanent Legendary pool in community style lists.",
    sourceTier: "Community",
    bestAbilities: ["zero-gravity-set", "magnetic-pull", "team-spirit"],
    bestRoles: ["Setter", "Libero"],
    searchTerms: ["sagafura volleyball legends", "sagafura stats volleyball legends", "best legendary setter volleyball legends"],
    scores: { offense: 3, control: 8, defense: 8, mobility: 10, difficulty: 4 },
    stats: { Block: 50, Bump: 70, Dive: 80, Jump: 50, Serve: 10, Set: 75, Speed: 100, Spike: 40 },
  },
  {
    slug: "bakuri",
    name: "Bakuri",
    rarity: "Godly",
    role: "Spiker",
    communityTier: "A",
    summary: "High-pressure Godly spiker with maxed jump and spike plus enough serve threat to stay scary in ranked.",
    signature: "Bakuri is the classic finish-the-play style for teams that already have a real setter.",
    whyPlayersSearch: "Bakuri suits a dedicated spiker playing alongside a setter who can create attacking opportunities.",
    availability: "Permanent Godly pool in community references.",
    sourceTier: "Community",
    bestAbilities: ["divine-strength", "shield-breaker", "boom-jump"],
    bestRoles: ["Spiker", "Blocker"],
    searchTerms: ["bakuri volleyball legends", "bakuri stats volleyball legends", "best godly spiker volleyball legends"],
    scores: { offense: 9, control: 4, defense: 5, mobility: 5, difficulty: 5 },
    stats: { Block: 60, Bump: 35, Dive: 45, Jump: 100, Serve: 85, Set: 35, Speed: 40, Spike: 100 },
  },
  {
    slug: "hirakumi",
    name: "Hirakumi",
    rarity: "Godly",
    role: "Blocker",
    communityTier: "A",
    summary: "Godly blocker built around oppressive net play and extremely fast downward blocks.",
    signature: "Hirakumi trades speed for some of the most punishing block conversions in the style roster.",
    whyPlayersSearch: "Hirakumi focuses on blocking at the net, trading mobility for defensive pressure.",
    availability: "Permanent Godly style after its dedicated update according to community trackers.",
    sourceTier: "Community",
    bestAbilities: ["steel-block", "rolling-thunder", "divine-strength"],
    bestRoles: ["Blocker"],
    searchTerms: ["hirakumi volleyball legends", "best block and jump character volleyball legends roblox", "hirakumi stats volleyball legends"],
    scores: { offense: 6, control: 4, defense: 10, mobility: 2, difficulty: 6 },
    stats: { Block: 100, Bump: 35, Dive: 30, Jump: 85, Serve: 50, Set: 30, Speed: 20, Spike: 70 },
  },
  {
    slug: "taichou",
    name: "Taichou",
    rarity: "Secret",
    role: "Setter",
    communityTier: "A",
    summary: "Limited secret setter whose boosted sets can stack spike power and turn coordinated teams into point-ending machines.",
    signature: "Ground and jump sets apply offensive buffs, with faster side sets amplifying spike power the most.",
    whyPlayersSearch: "Taichou rewards coordinated attacks by strengthening the spikes that follow its sets.",
    availability: "Legacy limited Secret style according to community update logs and style pages.",
    sourceTier: "Community",
    bestAbilities: ["zero-gravity-set", "magnetic-pull", "extra-touch"],
    bestRoles: ["Setter"],
    searchTerms: ["taichou volleyball legends", "taichou stats volleyball legends", "best setter volleyball legends secret"],
    scores: { offense: 6, control: 10, defense: 6, mobility: 8, difficulty: 9 },
    stats: { Block: 20, Bump: 35, Dive: 65, Jump: 100, Serve: 80, Set: 100, Speed: 85, Spike: 45 },
  },
  {
    slug: "timeskip-kyamo",
    name: "Timeskip Kyamo",
    rarity: "Secret",
    role: "Setter",
    communityTier: "S",
    summary: "Community-favorite secret setter with Super Set float control and some of the strongest playmaking in the entire game.",
    signature: "Directional sets instantly float to a fixed point before dropping, making offensive timing much harder to read.",
    whyPlayersSearch: "Timeskip Kyamo uses floating sets to change attacking timing and make plays harder to read.",
    availability: "Timeskip Kyamo’s Christmas return ended December 23, 2026 at 11:30 AM ET.",
    sourceTier: "Community",
    bestAbilities: ["zero-gravity-set", "magnetic-pull", "extra-touch"],
    bestRoles: ["Setter"],
    searchTerms: ["timeskip kyamo volleyball legends", "timeskip kyamo stats volleyball legends", "best setter style volleyball legends"],
    scores: { offense: 5, control: 10, defense: 6, mobility: 8, difficulty: 9 },
    stats: { Block: 50, Bump: 40, Dive: 60, Jump: 90, Serve: 100, Set: 100, Speed: 85, Spike: 35 },
  },
  {
    slug: "timeskip-okazu",
    name: "Timeskip Okazu",
    rarity: "Secret",
    role: "Setter",
    communityTier: "S",
    summary: "Timeskip Okazu (TSO) returns in Update 94 with Anger to make Rainbow Serves easier to hit, plus a new Border Set.",
    signature: "Anger adds rainbow segments to the serve power bar. Jump Set with tilt performs a Border Set that slows before the sideline, end line or net.",
    whyPlayersSearch: "Timeskip Okazu combines setting with serve pressure for players who want both support and attacking options.",
    availability: "The announced Update 94 return ended November 14, 2026 at 11:30 AM ET. No extension was announced in Update 96.",
    sourceTier: "Community",
    bestAbilities: ["curve-spike", "zero-gravity-set", "magnetic-pull"],
    bestRoles: ["Setter", "All-Rounder"],
    searchTerms: ["timeskip okazu volleyball legends", "timeskip oigawa volleyball legends", "timeskip okazu stats volleyball legends"],
    scores: { offense: 7, control: 10, defense: 5, mobility: 7, difficulty: 8 },
    stats: { Block: 40, Bump: 35, Dive: 55, Jump: 95, Serve: 100, Set: 100, Speed: 75, Spike: 45 },
  },
  {
    slug: "mikage",
    name: "Mikage",
    rarity: "Secret",
    role: "Blocker",
    communityTier: "A",
    summary: "Secret blocker whose Ghost Arms expand blocking reach after charging through defensive touches.",
    signature: "Bumps, dives, and sets charge Ghost Arms. When charged, the wider block and directional tilts let you redirect the return.",
    whyPlayersSearch: "Mikage is a blocker-first Secret choice for players who value front-row control over generic offensive rankings.",
    availability: "Returned in Update 62 (March 21, 2026) and left again on April 4, 2026 at 11:30 AM ET. Watch for the next return window.",
    sourceTier: "Community",
    bestAbilities: ["steel-block", "rolling-thunder", "divine-strength"],
    bestRoles: ["Blocker", "Spiker"],
    searchTerms: ["mikage volleyball legends", "mikage stats volleyball legends", "best blocker volleyball legends"],
    scores: { offense: 8, control: 4, defense: 10, mobility: 3, difficulty: 7 },
    stats: { Block: 100, Bump: 20, Dive: 40, Jump: 100, Serve: 65, Set: 20, Speed: 30, Spike: 85 },
  },
  {
    slug: "akari",
    name: "Akari",
    rarity: "Ultra",
    role: "All-Rounder",
    communityTier: "S",
    summary: "Ultra style built around dash-based air movement, combo extensions, and unique mid-air repositioning.",
    signature: "Akari's dash system allows extra airborne actions before and after the dash, opening up much richer movement than standard styles.",
    whyPlayersSearch: "Akari uses air dashes to reposition and extend airborne plays. It suits players willing to practice movement timing.",
    availability: christmasReturns.nextWindow,
    sourceTier: "Community",
    bestAbilities: ["redirection-jump", "extra-touch", "lead-feet"],
    bestRoles: ["All-Rounder", "Spiker"],
    searchTerms: ["akari volleyball legends", "akari stats volleyball legends", "ultra style volleyball legends"],
    scores: { offense: 8, control: 7, defense: 5, mobility: 10, difficulty: 9 },
  },
];

export const abilities: AbilityEntry[] = [
  {
    slug: "lead-feet",
    name: "Lead Feet",
    rarity: "Secret",
    kind: "Movement",
    communityTier: "S",
    summary: "Momentum-cancel ability that lets you stop mid-air, drop early, and create nasty bait sequences.",
    whyItMatters: "Lead Feet lets you cancel momentum and drop early to bait a blocker or change your timing.",
    sourceTier: "Community",
    availability: update101AbilityNotices["lead-feet"],
    bestWith: ["kijo", "jinko", "yogan"],
    searchTerms: ["lead feet volleyball legends", "how to increase secret pity in volleyball legends"],
  },
  {
    slug: "curve-spike",
    name: "Curve Spike",
    rarity: "Godly",
    kind: "Offense",
    communityTier: "S",
    summary: "Adds hard-to-read curve and float behavior to spikes and serves through directional tilt inputs.",
    whyItMatters: "Curve Spike adds directional options to serves and spikes, helping you attack open lanes.",
    sourceTier: "Community",
    bestWith: ["jinko", "sanju", "azmei"],
    searchTerms: ["curve spike volleyball legends", "best volleyball legends abilities"],
  },
  {
    slug: "redirection-jump",
    name: "Redirection Jump",
    rarity: "Godly",
    kind: "Movement",
    communityTier: "S",
    summary: "Lets you change direction mid-air for fake lanes, clutch redirects, and surprise angle changes.",
    whyItMatters: "This is one of the cleanest high-skill tools in the game and a natural pair for spikers with already strong point-ending pressure.",
    sourceTier: "Community",
    bestWith: ["kijo", "ronin", "sanju"],
    searchTerms: ["redirection jump volleyball legends", "volleyball legends ability tier list"],
  },
  {
    slug: "shield-breaker",
    name: "Shield Breaker",
    rarity: "Secret",
    kind: "Offense",
    communityTier: "S",
    summary: "Turns the next spike into a block-breaking hammer that can pierce through front-line defense.",
    whyItMatters: "Shield Breaker is a top-end finisher for smaller team modes where one clean touch often ends the rally.",
    sourceTier: "Community",
    bestWith: ["ronin", "kijo", "azmei"],
    searchTerms: ["shield breaker volleyball legends", "secret ability volleyball legends"],
  },
  {
    slug: "steel-block",
    name: "Steel Block",
    rarity: "Legendary",
    kind: "Defense",
    communityTier: "A",
    summary: "Popular early-game defensive ability that can convert strong blocks into instant-downward offense.",
    whyItMatters: "Steel Block supports a defensive playstyle by turning blocks into downward pressure.",
    sourceTier: "Community",
    bestWith: ["kisuki", "kyoshin", "kozei"],
    searchTerms: ["steel block volleyball legends", "best common ability volleyball legends"],
  },
  {
    slug: "magnetic-pull",
    name: "Magnetic Pull",
    rarity: "Secret",
    kind: "Utility",
    communityTier: "A",
    summary: "Pulls the ball back into your hitting zone and opens up wild recovery or bait-and-switch plays.",
    whyItMatters: "Magnetic Pull is one of the best utility tools for coordinated teams and flexible setters who save ugly second touches.",
    sourceTier: "Community",
    availability: update101AbilityNotices["magnetic-pull"],
    bestWith: ["kyamo", "feiko", "yokai"],
    searchTerms: ["magnetic pull volleyball legends", "best utility ability volleyball legends"],
  },
  {
    slug: "boom-jump",
    name: "Boom Jump",
    rarity: "Rare",
    kind: "Movement",
    communityTier: "B",
    summary: "Straight-up jump boost that makes attack angles, blocking reach, and front-row pressure easier.",
    whyItMatters: "Boom Jump adds reach for attacks and blocks while you develop your front-row timing.",
    sourceTier: "Community",
    bestWith: ["ronin", "kozei", "azmei"],
    searchTerms: ["boom jump volleyball legends", "volleyball legends jump ability"],
  },
  {
    slug: "zero-gravity-set",
    name: "Zero Gravity Set",
    rarity: "Legendary",
    kind: "Utility",
    communityTier: "A",
    summary: "Slows the tempo of your next set to create cleaner spike timing and easier follow-up reads.",
    whyItMatters: "Zero Gravity Set helps setters adjust the pace of a play and give teammates time to line up a spike.",
    sourceTier: "Community",
    bestWith: ["kyamo", "feiko", "okazu"],
    searchTerms: ["setter abilities volleyball legends", "best setting ability volleyball legends"],
  },
  {
    slug: "super-sprint",
    name: "Super Sprint",
    rarity: "Common",
    kind: "Movement",
    communityTier: "B",
    summary: "Starter movement ability that gives a huge short burst of speed and still matters in real matches.",
    whyItMatters: "Super Sprint helps you reposition quickly and reach balls that would otherwise be out of range.",
    sourceTier: "Community",
    bestWith: ["sagumi", "yachikusai", "yokai"],
    searchTerms: ["super sprint volleyball legends", "starter ability volleyball legends"],
  },
  {
    slug: "team-spirit",
    name: "Team Spirit",
    rarity: "Common",
    kind: "Utility",
    communityTier: "C",
    summary: "Team-wide movement buff that is niche in solo queue but can still create tempo swings in coordinated teams.",
    whyItMatters: "Team Spirit works best when teammates coordinate their movement around its speed boost.",
    sourceTier: "Community",
    bestWith: ["sagumi", "sagafura", "kosumi"],
    searchTerms: ["team spirit volleyball legends", "worst ability volleyball legends"],
  },
  {
    slug: "rolling-thunder",
    name: "Rolling Thunder",
    rarity: "Common",
    kind: "Defense",
    communityTier: "B",
    summary: "Long-distance dive ability that covers a huge amount of court and helps defensive players survive bad positioning.",
    whyItMatters: "Rolling Thunder extends your recovery range when a normal dive cannot reach the ball.",
    sourceTier: "Community",
    bestWith: ["kisuki", "hirakumi", "mikage"],
    searchTerms: ["rolling thunder volleyball legends", "best dive ability volleyball legends"],
  },
  {
    slug: "moonball",
    name: "Moonball",
    rarity: "Rare",
    kind: "Utility",
    communityTier: "C",
    summary: "Turns a bump into a high, fast-dropping moonball that can steal points against slower teams or weak back rows.",
    whyItMatters: "Moonball gives you a different bump trajectory to test gaps in the opposing back row.",
    sourceTier: "Community",
    bestWith: ["yachikusai", "sagafura", "kosumi"],
    searchTerms: ["moonball volleyball legends", "rare ability volleyball legends"],
  },
  {
    slug: "divine-strength",
    name: "Divine Strength",
    rarity: "Godly",
    kind: "Offense",
    communityTier: "A",
    summary: "Spike-power amplifier that also improves tilt reliability, giving offensive styles cleaner back-line and downward pressure.",
    whyItMatters: "Divine Strength adds attacking pressure for players who want stronger spikes and tilts.",
    sourceTier: "Community",
    bestWith: ["bakuri", "mikage", "azmei"],
    searchTerms: ["divine strength volleyball legends", "godly ability volleyball legends"],
  },
  {
    slug: "extra-touch",
    name: "Extra Touch",
    rarity: "Secret",
    kind: "Utility",
    communityTier: "S",
    summary: "High-end utility ability that extends play sequences and gives coordinated teams extra room to create unusual scoring patterns.",
    whyItMatters: "Extra Touch gives coordinated teams more room to extend a play and set up an attack.",
    sourceTier: "Community",
    bestWith: ["taichou", "timeskip-kyamo", "akari"],
    searchTerms: ["extra touch volleyball legends", "secret ability tier list volleyball legends"],
  },
];

export const availabilityEvents: AvailabilityEvent[] = [
  { subjectType: "Style", subjectSlug: "akari", label: "Akari Christmas return", window: christmasReturns.pairWindow, updateNumber: 101, status: "Limited window", endsAt: christmasReturns.christmasDayEndsAt, sourceTier: "Official", note: "Akari returned alongside Jinko for 24 hours." },
  { subjectType: "Style", subjectSlug: "jinko", label: "Jinko Christmas return", window: christmasReturns.pairWindow, updateNumber: 101, status: "Limited window", endsAt: christmasReturns.christmasDayEndsAt, sourceTier: "Official", note: "Jinko returned alongside Akari for 24 hours." },
  { subjectType: "Style", subjectSlug: "kazana", label: "Kazana Christmas return", window: christmasReturns.kazanaWindow, updateNumber: 101, status: "Not currently available", endsAt: christmasReturns.kazanaEndsAt, sourceTier: "Official", note: "Kazana’s 48-hour return ended when Akari and Jinko returned." },
  { subjectType: "Style", subjectSlug: "timeskip-hinto", label: "Timeskip Hinto Christmas return", window: "December 19–23, 2026 (ended at 11:30 AM ET)", updateNumber: 101, status: "Not currently available", endsAt: christmasStyleEndsAt, sourceTier: "Official", note: "TSH returned with a Christmas nametag." },
  { subjectType: "Style", subjectSlug: "timeskip-kyamo", label: "Timeskip Kyamo Christmas return", window: "December 19–23, 2026 (ended at 11:30 AM ET)", updateNumber: 101, status: "Not currently available", endsAt: christmasStyleEndsAt, sourceTier: "Official", note: "TSK returned with a Christmas nametag." },
  { subjectType: "Ability", subjectSlug: "lead-feet", label: "Lead Feet return", window: "December 19 to January 9", updateNumber: 101, status: "Limited window", sourceTier: "Official", note: "Lead Feet replaces Mag Pull in the Ability pool." },
  { subjectType: "Style", subjectSlug: "timeskip-hinto", label: "Timeskip Hinto return", window: "December 12–19, 2026 (ends 11:30 AM ET)", updateNumber: 100, status: "Limited window", endsAt: timeskipHintoEndsAt, sourceTier: "Official", note: "Timeskip Hinto returns in Update 100 with his own look and Masteries for extra rewards." },
  { subjectType: "Style", subjectSlug: "feiko", label: "Feiko return", window: "December 5–19, 2026 (ends 11:30 AM ET)", updateNumber: 99, status: "Limited window", endsAt: feikoEndsAt, sourceTier: "Official", note: "Feiko returns in Update 99 following the community vote." },
  { subjectType: "Style", subjectSlug: "koruto", label: "Koruto release window", window: "November 28 – December 12, 2026 (ends 11:30 AM ET)", updateNumber: 98, status: "Limited window", endsAt: korutoEndsAt, debut: true, sourceTier: "Official", note: "Koruto debuts as a Secret style in Update 98." },
  { subjectType: "Style", subjectSlug: "yogan", label: "Yogan return", window: "November 21 – December 5, 2026 (ends 11:30 AM ET)", updateNumber: 97, status: "Limited window", endsAt: "2026-12-05T11:30:00-05:00", sourceTier: "Official", note: "Yogan returns for two weeks following the community vote." },
  { subjectType: "Style", subjectSlug: "twins", label: "Twins return extended", window: "November 7–21, 2026 at 11:30 AM ET", updateNumber: 96, status: "Limited window", endsAt: "2026-11-21T11:30:00-05:00", sourceTier: "Official", note: "Update 96 extended the Twins’ return by one week." },
  { subjectType: "Style", subjectSlug: "twins", label: "Twins return", window: "November 7–14, 2026 at 11:30 AM ET", updateNumber: 95, status: "Not currently available", sourceTier: "Official", note: "Original return window; extended by Update 96 to November 21 at 11:30 AM ET." },
  { subjectType: "Style", subjectSlug: "timeskip-okazu", label: "Timeskip Okazu return", window: "October 31 – November 14, 2026 at 11:30 AM ET", updateNumber: 94, status: "Not currently available", endsAt: "2026-11-14T11:30:00-05:00", sourceTier: "Official", note: "TSO’s announced return window ended November 14 at 11:30 AM ET." },
  { subjectType: "Style", subjectSlug: "kijo", label: "Kijo return", window: "October 24 – November 7, 2026 at 11:30 AM ET", updateNumber: 93, status: "Not currently available", sourceTier: "Official", note: "Kijo’s Update 93 return ended November 7, 2026 at 11:30 AM ET." },
  { subjectType: "Style", subjectSlug: "jinko", label: "Jinko return", window: "October 3–17, 2026", updateNumber: 90, status: "Not currently available", sourceTier: "Official", note: "Returned with Update 90 alongside five Mastery reward levels. The announcement does not give an exact closing time." },
  {
    subjectType: "Style",
    subjectSlug: "hidari",
    label: "Hidari return",
    window: "Began July 25, 2026",
    updateNumber: 80,
    status: "Unknown",
    sourceTier: "Community",
    note: "Hidari returned in Update 80. This record does not establish the end date or current availability.",
  },
  {
    subjectType: "Style",
    subjectSlug: "encho",
    label: "Encho return",
    window: "June 27, 2026",
    updateNumber: 76,
    status: "Not currently available",
    sourceTier: "Community",
    note: "This confirmed a return after the original Update 63 window; Encho is not permanently removed.",
  },
  {
    subjectType: "Style",
    subjectSlug: "kijo",
    label: "Kijo return",
    window: "June 20, 2026 for one week",
    updateNumber: 75,
    status: "Not currently available",
    sourceTier: "Community",
    note: "Kijo returned with profile inspect and spectating. This June window has ended.",
  },
  {
    subjectType: "Style",
    subjectSlug: "feiko",
    label: "Feiko return",
    window: "May 30, 2026",
    updateNumber: 72,
    status: "Not currently available",
    sourceTier: "Community",
    note: "An earlier Feiko return documented in Update 72.",
  },
  {
    subjectType: "Ability",
    subjectSlug: "lead-feet",
    label: "Lead Feet return",
    window: "May 9, 2026",
    updateNumber: 69,
    status: "Not currently available",
    sourceTier: "Community",
    note: "The Secret ability returned with the Ricochet 2v2 update.",
  },
  {
    subjectType: "Style",
    subjectSlug: "twins",
    label: "Twins return",
    window: "April 4–11, 2026",
    updateNumber: 64,
    status: "Not currently available",
    sourceTier: "Community",
    note: "Tournament Week return window.",
  },
  {
    subjectType: "Style",
    subjectSlug: "encho",
    label: "Encho debut",
    window: "March 28–April 11, 2026",
    updateNumber: 63,
    status: "Not currently available",
    sourceTier: "Community",
    note: "First Evo banner and Stretch debut.",
  },
  {
    subjectType: "Style",
    subjectSlug: "kijo",
    label: "Kijo debut",
    window: "March 7–21, 2026",
    updateNumber: 60,
    status: "Not currently available",
    sourceTier: "Community",
    note: "First documented Super Tilt banner.",
  },
];

export function getAvailabilityHistory(subjectType: AvailabilityEvent["subjectType"], subjectSlug: string) {
  return availabilityEvents.filter((event) => event.subjectType === subjectType && event.subjectSlug === subjectSlug);
}

export function getLatestAvailability(subjectType: AvailabilityEvent["subjectType"], subjectSlug: string) {
  return getAvailabilityHistory(subjectType, subjectSlug)[0];
}

export const updates: UpdateEntry[] = [
  {
    slug: "update-101", title: "Volleyball Legends Update 101: Christmas Returns & Lead Feet",
    published: update101.releasedAt, lastChecked: christmasReturns.updated, sourceTier: "Official",
    summary: update101.summary, bodySummary: christmasReturns.summary,
    highlights: [christmasReturns.nextWindow, christmasReturns.present, christmasReturns.matchGifts, "The lobby’s new STYLOTRON screen tracks returns.", "Lead Feet replaces Mag Pull in the Ability pool until January 9.", "A continuous 2× Lucky event runs until 12:00 AM ET on January 1, 2027.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_101", "MERRY_CHRISTMAS", "LEAD_FEET_IS_BACK"], focusStyles: ["akari", "jinko", "kazana", "timeskip-hinto", "timeskip-kyamo"],
  },
  {
    slug: "update-100", title: "Volleyball Legends Update 100: Clans & Timeskip Hinto Return",
    published: update100.releasedAt, lastChecked: update100.lastVerified, sourceTier: "Official",
    summary: update100.summary, bodySummary: update100.summary,
    highlights: ["Create or join Clans at level 30 and earn Clan Points in ranked.", "Timeskip Hinto returns with Masteries until December 19 at 11:30 AM ET.", "The AFK Place adds a 10-minute spin wheel with Lucky Spin rewards.", "A 48-hour 2× Lucky event runs December 12–14.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_100", "TSH_IS_BACK", "CLANS"], focusStyles: ["timeskip-hinto"],
  },
  {
    slug: "update-99", title: "Volleyball Legends Update 99: Season 21 & Feiko Return",
    published: update99.releasedAt, lastChecked: update99.lastVerified, sourceTier: "Official",
    summary: update99.summary, bodySummary: update99.summary,
    highlights: ["Season 21 introduces Christmas cosmetics, an Advent Calendar and two new maps.", "Feiko’s announced return ends December 19 at 11:30 AM ET.", "A 48-hour 2× Lucky event runs December 5–7.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_99", "SEASON_21", "LET_IT_SNOW"], focusStyles: ["feiko"],
  },
  {
    slug: "update-98", title: "Volleyball Legends Update 98: Koruto & 2× Lucky Event",
    published: update98.releasedAt, lastChecked: update98.lastVerified, sourceTier: "Official",
    summary: update98.summary, bodySummary: update98.summary,
    highlights: ["Koruto loads rounds through ground defense, jump sets, spikes and serves, then uses Special in midair to DRAW.", "Koruto’s announced availability ends December 12 at 11:30 AM ET.", "A 48-hour 2× Lucky event runs November 28–30.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins in total."],
    codes: ["UPDATE_98", "KORUTO", "HIGH_NOON"], focusStyles: [],
  },
  {
    slug: "update-97", title: "Volleyball Legends Update 97: Yogan Return & Riku Buff",
    published: update97.releasedAt, lastChecked: update97.lastVerified, sourceTier: "Official",
    summary: update97.summary, bodySummary: update97.summary,
    highlights: ["Yogan returns until December 5 at 11:30 AM ET.", "Riku’s REBOUND needs one fewer spike to charge.", "Separate 2× Lucky events run November 21–23 and November 26–27.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_97", "YOGAN_RETURNS", "TURKEY_STAMPEDE"], focusStyles: ["yogan"],
  },
  {
    slug: "update-96", title: "Volleyball Legends Update 96: Riku Rework & Chat Bubbles",
    published: update96.releasedAt, lastChecked: update96.lastVerified, sourceTier: "Official",
    summary: update96.summary, bodySummary: update96.summary,
    highlights: ["Charge Riku’s REBOUND with 3–4 spikes, then activate the walls with Special.", "Riku has not returned to the style rotation.", "The Twins’ return is extended until November 21 at 11:30 AM ET.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_96", "RIKU_REWORK", "NEW_CHAT_BUBBLES"], focusStyles: ["twins"],
  },
  {
    slug: "update-95", title: "Volleyball Legends Update 95: Season 20 & Twins Return",
    published: update95.releasedAt, lastChecked: update95.lastVerified, sourceTier: "Official",
    summary: update95.summary, bodySummary: update95.summary,
    highlights: ["Season 20 adds Wild West cosmetics and Cowboy Season maps.", "The Twins and TSO are available until November 14 at 11:30 AM ET.", "Easy Money Bundle available until November 21 at 11:30 AM ET.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_95", "YEEHAW", "TWINS_STANDOFF"], focusStyles: ["twins", "timeskip-okazu"],
  },
  {
    slug: "update-94", title: "Volleyball Legends Update 94: TSO Rework & Vampire Bundle",
    published: update94.releasedAt, lastChecked: update94.lastVerified, sourceTier: "Official",
    summary: "See the Update 94 changes: Timeskip Okazu’s rework and return, Vampire Bundle, new codes, 2× Lucky event and bug fixes.",
    bodySummary: "Update 94 reworks Timeskip Okazu with Anger and Border Set mechanics and brings him back for two weeks. It also adds the Vampire Bundle, three new codes and a 2× Lucky event. The Cursed Tournament has ended, but its shop remains open for a limited time.",
    highlights: ["TSO returns until November 14, 2026 at 11:30 AM ET.", "Build Anger for Rainbow Serves and use Jump Set with tilt for Border Set.", "The Vampire Bundle includes a score effect, jersey and profile art.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_94", "TSO_RETURNS", "VAMPIRES"], focusStyles: ["timeskip-okazu"],
  },
  {
    slug: "update-93", title: "Volleyball Legends Update 93: Cursed Tournament & Kijo",
    published: update93.releasedAt, lastChecked: update93.lastVerified, sourceTier: "Official",
    summary: update93.summary,
    highlights: ["Play the Cursed 1v1 Tournament and earn Challenger Tokens.", "Kijo returns until November 7 at 11:30 AM ET.", "Mamori’s Perfect Parry now launches opponents in an arc.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_93", "CURSED", "TOURNAMENT"], focusStyles: ["kijo", "mamori"],
  },
  {
    slug: "update-92", title: "Volleyball Legends Update 92: Mamori, 2× Luck & Codes",
    published: update92.releasedAt, lastChecked: update92.lastVerified, sourceTier: "Official",
    summary: update92.summary,
    highlights: ["Mamori introduces Parry, Perfect Parry, and an aerial Charge.", "The October 17–19 event doubles Secret chances and halves Secret pity.", "Three new codes give 13 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_92", "MAMORI", "PARRY"], focusStyles: ["mamori"],
  },
  {
    slug: "update-91", title: "Volleyball Legends Update 91: Replays, 2× Luck & Codes",
    published: update91.releasedAt, summary: update91.summary,
    sourceTier: "Official", lastChecked: update91.lastVerified,
    highlights: ["Vote to replay each point with the Replay button or Z. A majority vote starts the replay.", "Each match ends with a highlight reel, starting with the MVP’s winning points.", "The October 10–12 event doubles Secret chances to 1% and lowers Secret pity to 100.", "Three new codes offer 10 Lucky Style Spins and 5 Lucky Ability Spins."],
    codes: ["UPDATE_91", "REPLAYS", "MVP"],
  },
  {
    slug: "update-90", title: "Volleyball Legends Update 90: Jinko Mastery, Slots & Codes",
    published: update90.releasedAt, summary: update90.summary,
    sourceTier: "Official", lastChecked: update90.lastVerified,
    highlights: ["Jinko returns through October 17 with five Mastery reward levels.", "Style and Ability slots now each have a 100-slot cap and can be bought with Gems.", "Four new codes offer 10 Lucky Style Spins, 5 Lucky Ability Spins, and 100 Gems."],
    codes: update90Codes.map((entry) => entry.code), focusStyles: ["jinko"],
  },
  {
    slug: "update-80-hidari-encho",
    title: "Volleyball Legends Update 80: Hidari Return & Encho Balance Pass",
    published: "2026-07-25",
    summary: "Update 80 opened a limited Hidari return window and shipped a new three-code cluster alongside Encho balance changes.",
    sourceTier: "Community",
    highlights: [
      "Hidari returned to the limited pool; check the in-game banner for the exact remaining window.",
      "Encho received balance changes, so older mastery and matchup advice should be retested before treating it as current.",
      "Community code trackers agreed on UPDATE_80, HIDARI_FINALLY, and ENCHO_NERF on July 25–27.",
      "This entry is a community-verified snapshot. The official Discord is the source of truth for an unindexed full changelog.",
    ],
    codes: ["UPDATE_80", "HIDARI_FINALLY", "ENCHO_NERF"],
    focusStyles: ["encho"],
    lastChecked: "July 27, 2026",
    evidenceNote: "This historical entry is community-verified. The official Discord is the verification route for the complete developer announcement and any same-day correction.",
    affectedPages: [
      { label: "Codes", href: "/codes" },
      { label: "Hidari style guide", href: "/styles/hidari" },
      { label: "Encho style guide", href: "/styles/encho" },
      { label: "Style tier list", href: "/tier-list/styles" },
    ],
  },
  {
    slug: "update-76-encho-return",
    title: "Volleyball Legends Update 76: Encho Return",
    published: "2026-06-27",
    summary: "Update 76 brought Encho back and established that the Evo style can return after its original banner ends.",
    sourceTier: "Community",
    highlights: [
      "Encho returned in a limited window after the original Update 63 banner.",
      "The return invalidates old claims that Encho was permanently unobtainable after April 11.",
      "Community trackers recorded UPDATE_76, ENCHO_RETURNS, and BALANCE_76 with the update.",
    ],
    codes: ["UPDATE_76", "ENCHO_RETURNS", "BALANCE_76"],
    focusStyles: ["encho"],
  },
  {
    slug: "update-75-kijo-return",
    title: "Volleyball Legends Update 75: Kijo Return, Profile Inspect & Spectating",
    published: "2026-06-20",
    summary: "Update 75 returned Kijo for one week and added profile inspect, spectating, and training-bot difficulties.",
    sourceTier: "Community",
    highlights: [
      "Kijo returned for one week; her Super Tilt remains a high-skill, high-reward mechanic.",
      "Profile inspect and spectating were added for easier player scouting and friend viewing.",
      "Community trackers recorded UPDATE_75, SPECTATING, and SHOW_OFF with the update.",
    ],
    codes: ["UPDATE_75", "SPECTATING", "SHOW_OFF"],
    focusStyles: ["kijo"],
  },
  {
    slug: "update-72-feiko-return",
    title: "Volleyball Legends Update 72: Feiko Return",
    published: "2026-05-30",
    summary: "Update 72 brought Feiko back for a limited window, confirming the Secret setter is part of the returning-banner cycle.",
    sourceTier: "Community",
    highlights: [
      "Feiko returned as a limited Secret setter option.",
      "The return matters for players deciding whether to save spins for a future setter banner.",
      "Community trackers recorded UPDATE_72, NEW_MAP, and SUMMER_DELUXE with the update.",
    ],
    codes: ["UPDATE_72", "NEW_MAP", "SUMMER_DELUXE"],
    focusStyles: ["feiko"],
  },
  {
    slug: "update-69-lead-feet-return",
    title: "Volleyball Legends Update 69: Ricochet 2v2 & Lead Feet Return",
    published: "2026-05-09",
    summary: "Update 69 paired the Ricochet 2v2 event with a documented Lead Feet return and a new code cluster.",
    sourceTier: "Community",
    highlights: [
      "Lead Feet returned as a limited Secret ability.",
      "The ability's return history makes its availability a banner question, not a permanent-pool assumption.",
      "Community trackers recorded UPDATE_69, RICOCHET_TOURNEY, and BALANCE_CHANGES with the update.",
    ],
    codes: ["UPDATE_69", "RICOCHET_TOURNEY", "BALANCE_CHANGES"],
    focusStyles: ["kijo", "jinko"],
  },
  {
    slug: "update-65-season-14",
    title: "Volleyball Legends Update 65: Season 14, Easter Season & Chaos Tease",
    published: "2026-04-11",
    summary: "Update 65 launched Season 14 and the Easter Season, brought back egg-themed rewards and cosmetics, teased Chaos mode for the following week, and shipped three fresh codes.",
    sourceTier: "Community",
    highlights: [
      "Season 14 / Easter Season launch: eggs now drop randomly in all servers, and the season pass UI gets a dedicated eggs tab.",
      "Event rewards include returning Season 2 cosmetics, new score effects, new player cards, and a new pink-and-purple jersey in the tournament store.",
      "New Easter bundle includes an Easter version of the Time Stopper score effect plus 10 Lucky Spins.",
      "Chaos mode was officially teased as the next week's gamemode.",
      "Balance note: Kisuki's dive hitbox was buffed to make the style more reliable on defense.",
      "2x Lucky event ran from April 11, 2026 to April 13, 2026 at 11:30 AM ET.",
      "Encho's original banner ended on April 11. It later returned in Update 76, so the end of this window was not permanent removal.",
      "Codes surfaced alongside the update: UPDATE_65, SEASON_14, EASTER_UPDATE.",
    ],
    codes: ["UPDATE_65", "SEASON_14", "EASTER_UPDATE"],
    focusStyles: ["kisuki", "encho"],
  },
  {
    slug: "update-64-tournament-week",
    title: "Volleyball Legends Update 64: Tournament Week, Challenger Tokens & Twins Return",
    published: "2026-04-04",
    summary: "Update 64 introduced a recurring Tournament Week system, a brand new Challenger Tokens currency and Tournament Shop, plus the Twins return and another 48-hour 2x Luck window.",
    sourceTier: "Community",
    highlights: [
      "Tournament Week: twice-daily 2-hour tournaments on a rotating map pool (Beach, Pro Beach, Christmas Court).",
      "New currency — Challenger Tokens — earned per tournament win and bonus-awarded by leaderboard position.",
      "New Tournament Shop lets you spend Challenger Tokens on titles, Lucky spins, gems, and a new jersey.",
      "Twins returned as a limited style until April 11, 2026 at 11:30 AM ET.",
      "2x Lucky event April 4–6: Secret pity halved 200 → 100, Secret rates doubled 0.5% → 1%, Evo pity 400 → 200, Evo rates 0.25% → 0.5%.",
      "Lucky Style/Ability spin handout: 12 free spins over April 4 from 10:30 AM to 12:30 PM ET.",
      "Codes: UPDATE_64, TOURNAMENTS, CHALLENGER.",
    ],
    codes: ["UPDATE_64", "TOURNAMENTS", "CHALLENGER"],
    focusStyles: ["kijo"],
  },
  {
    slug: "update-63-encho-evo",
    title: "Volleyball Legends Update 63: Encho & the First Evo Rarity",
    published: "2026-03-28",
    summary: "Update 63 was a milestone patch: it introduced Encho, the very first style in the brand-new Evo rarity tier, along with the Stretch mechanic and a 48-hour 2x Luck window.",
    sourceTier: "Community",
    highlights: [
      "Encho: the first style ever released at the new Evo rarity tier — an All-Rounder with the Stretch signature mechanic (arms extend mid-air for a larger hitbox on blocks, spikes, serves and sets).",
      "Evo rarity drop rate on Lucky Spins: roughly 0.25%, far rarer than Secret during normal conditions and on a separate pity track.",
      "48-hour 2x Luck event launched alongside the update.",
      "The first Encho banner ended on April 11, 2026. Update 76 later confirmed that Encho can return in a limited window.",
      "Codes: UPDATE_63, EVO_RARITY, STRETCH.",
    ],
    codes: ["UPDATE_63", "EVO_RARITY", "STRETCH"],
  },
  {
    slug: "update-62-mikage-forfeit",
    title: "Volleyball Legends Update 62: Mikage Return & Ranked Forfeit",
    published: "2026-03-21",
    summary: "Update 62 brought back the limited 'ghost blocker' Mikage for a two-week window and finally added a ranked forfeit option for games that were already decided.",
    sourceTier: "Community",
    highlights: [
      "Mikage returned as a limited style until April 4, 2026.",
      "Ranked Forfeit: teams can now concede ranked matches once they're down by 12 points, saving time on already-decided games.",
      "Ball launcher quality-of-life improvements for training mode.",
      "Another 2x Luck event window for secret/evo rolls.",
      "Codes: UPDATE_62, MIKAGE_IS_BACK, BALL_MACHINES.",
    ],
    codes: ["UPDATE_62", "MIKAGE_IS_BACK", "BALL_MACHINES"],
    focusStyles: ["mikage"],
  },
  {
    slug: "update-61-season-13",
    title: "Volleyball Legends Update 61: Season 13 & St. Patrick's Event",
    published: "2026-03-14",
    summary: "Update 61 launched Season 13 with a St. Patrick's-themed ranked reset, a limited John Doe cosmetic bundle, and an updated ban policy.",
    sourceTier: "Community",
    highlights: [
      "Season 13 launched with a ranked reset and St. Patrick's theming.",
      "John Doe cosmetic bundle dropped as a 10,000-copy limited item.",
      "Updated ban policy around stalling and exploiting.",
      "Codes: UPDATE_61, SEASON_13, STPATRICKS_DAY.",
    ],
    codes: ["UPDATE_61", "SEASON_13", "STPATRICKS_DAY"],
  },
  {
    slug: "update-60-kijo",
    title: "Volleyball Legends Update 60: Kijo, Super Tilts, 2x Luck & New Codes",
    published: "2026-03-07",
    bodySummary: "Update 60 introduced Kijo and Super Tilts, alongside a weekend 2x Lucky Event and three codes.",
    summary: "Update 60 introduced Kijo and Super Tilts, alongside a weekend 2x Lucky Event and three codes.",
    sourceTier: "Community",
    highlights: [
      "New limited secret style: Kijo.",
      "Super tilt mechanic rewards charged left and right angle attacks.",
      "2x Lucky Event runs from March 7, 2026 to March 9, 2026 at 11:30 AM ET.",
      "Community reports say secret pity is halved from 200 to 100 and Ultra pity from 400 to 200 during the event.",
      "Codes surfaced alongside the update: UPDATE_60, KIJO, SUPER_TILTS.",
    ],
    codes: ["UPDATE_60", "KIJO", "SUPER_TILTS"],
    focusStyles: ["kijo", "ronin", "jinko"],
  },
  {
    slug: "update-59-taichou-duels",
    title: "Volleyball Legends Update 59: Taichou 2026, Duels & Lucky Ability Spins",
    published: "2026-03-01",
    bodySummary: "Update 59 covered Taichou 2026, Duels, and a new set of spin codes.",
    summary: "Update 59 covered Taichou 2026, Duels, and a new set of spin codes.",
    sourceTier: "Community",
    highlights: [
      "Community code trackers reported UPDATE_59, TAICHOU_2026, and DUELS on March 1, 2026.",
      "The codes listed here belong to this historical release; check the codes page for their current status.",
    ],
    codes: ["UPDATE_59", "TAICHOU_2026", "DUELS"],
    focusStyles: ["taichou", "timeskip-kyamo", "timeskip-okazu"],
  },
  {
    slug: "update-56-jinko-lead-feet",
    title: "Volleyball Legends Update 56: Jinko Return, Lead Feet & 2x Lucky Event",
    published: "2026-02-07",
    summary: "Update 56 brought back Jinko, introduced the Lead Feet Secret ability, and included a 2x Lucky Event.",
    sourceTier: "Community",
    highlights: [
      "Jinko returned for a limited event window.",
      "Lead Feet launched as a new secret ability focused on momentum cancels.",
      "The update included a 2x Lucky Event affecting Secret chances and pity.",
    ],
    codes: ["UPDATE_56", "LEAD_FEET", "LIMITED_ABILITY"],
    focusStyles: ["jinko", "kisuki", "yogan"],
  },
];

export const homepageRecentlyUpdatedPages: HomepageRecentlyUpdatedPage[] = [
  { title: "Update 101", href: "/updates/update-101", sourceLabel: "Official", updatedAt: christmasReturns.updated, reason: "Christmas Style returns, Lead Feet and 2× Lucky." },
  { title: "Codes", href: "/codes", sourceLabel: "Official", updatedAt: pageFreshness.codesLastChecked, reason: "See Christmas code deadlines and the three Update 101 launch codes." },
  { title: "Christmas present #1", href: "/updates/update-101#christmas-presents", sourceLabel: "Official", updatedAt: christmasReturns.updated, reason: christmasReturns.present },
  { title: "Spin Budget", href: "/tools/spin-budget", sourceLabel: "Official", updatedAt: update101.lastVerified, reason: "Continuous Christmas event rates until 12:00 AM ET on January 1, 2027." },
  { title: "Return Dates", href: "/style-return-dates", sourceLabel: "Official", updatedAt: christmasReturns.updated, reason: "See when Akari and Jinko leave the Style pool." },
  { title: "Lead Feet", href: "/abilities/lead-feet", sourceLabel: "Official", updatedAt: update101.lastVerified, reason: "Ability pool change and Hotfix 101.1.0 guidance for affected Mag Pull rolls." },
];

export const heroImages: HeroImage[] = [
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-d22019d0a463ee9b5007f2c23372319d/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 1" },
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-bc57ae09891bf89635d3c970fce204c3/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 2" },
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-44f446482d6b29608ef20cec35ddfacb/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 3" },
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-68cdb368cddb2f28cd0e8b6601076801/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 4" },
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-8e325982bd8c01897beb6772e0b2d566/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 5" },
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-9fa64d34b83879a4bc9174ddef561ab3/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 6" },
  { cdnUrl: "https://tr.rbxcdn.com/180DAY-ef6e28ecd97772d5c826536e2e8905fe/768/432/Image/Png/noFilter", alt: "Volleyball Legends official preview 7" },
];

export const videoPosterImage: HeroImage = {
  cdnUrl: "https://tr.rbxcdn.com/180DAY-94d8a00d83f26f36de332fbba2223f3c/768/432/UnknownImage/Png/noFilter",
  alt: "Volleyball Legends game preview video poster frame",
};

export const patchDiffs: PatchDiffSection[] = [
  {
    fromSlug: "update-64-tournament-week",
    toSlug: "update-65-season-14",
    label: "U64 → U65",
    summary: "Historical U64 → U65 comparison. Encho's first banner ended in U65, but a later U76 return means that end was not permanent removal.",
    rows: [
      { field: "Current ranked season", before: "Season 13 (U61)", after: "Season 14 (U65)", delta: "ELO reset — ladder climb restarts for everyone" },
      { field: "Encho first banner", before: "Obtainable (Evo banner, 0.25% on Lucky Spins)", after: "Initial banner ended", delta: "Later superseded by an Update 76 return" },
      { field: "Active code pool", before: "UPDATE_64 / TOURNAMENTS / CHALLENGER", after: "UPDATE_65 / SEASON_14 / EASTER_UPDATE + prior U64 codes", delta: "6 active codes — the largest live pool in months" },
      { field: "Event layer", before: "Tournament Week rotation", after: "Easter Season egg grind + Season 14 banners", delta: "Shifts player attention from tournaments to event cosmetics and seasonal rewards" },
      { field: "Public teaser for next patch", before: "No next-week mode publicly teased", after: "Chaos mode announced for the following week", delta: "Signals another mode-focused Saturday update is queued immediately after U65" },
      { field: "Balance note", before: "No headline defensive buff", after: "Kisuki dive hitbox buffed", delta: "Libero/defense players got a quieter but real reliability bump" },
    ],
  },
  {
    fromSlug: "update-63-encho-evo",
    toSlug: "update-64-tournament-week",
    label: "U63 → U64",
    summary: "The pity-math patch. U64 halved Secret and Evo pity thresholds during its 2x Luck window and doubled the underlying rates.",
    rows: [
      { field: "Secret pity (2x event)", before: "200 spins", after: "100 spins", delta: "50% fewer spins to hard-pity a Secret" },
      { field: "Secret base rate (2x event)", before: "0.5%", after: "1.0%", delta: "2× baseline — effectively 4× cheaper vs a cold baseline spin" },
      { field: "Evo pity (2x event)", before: "400 spins", after: "200 spins", delta: "Only event where Encho hard-pity was reachable with a normal stack" },
      { field: "Evo base rate (2x event)", before: "0.25%", after: "0.5%", delta: "2× baseline Evo rate" },
      { field: "Free spin handout", before: "None", after: "12 Lucky spins over a 2-hour window", delta: "One-time seed stack tied to the Tournament Week launch" },
      { field: "Currency system", before: "Gems + Lucky Spins only", after: "+ Challenger Tokens", delta: "New currency with dedicated Tournament Shop" },
      { field: "Returning limited", before: "Encho banner", after: "Twins return window", delta: "Back-to-back limiteds — heavy spin pressure for completionists" },
    ],
  },
  {
    fromSlug: "update-62-mikage-forfeit",
    toSlug: "update-63-encho-evo",
    label: "U62 → U63",
    summary: "The rarity-ceiling patch. U63 introduced the Evo tier above Secret, fundamentally changing what 'top rarity' means.",
    rows: [
      { field: "Top rarity tier", before: "Secret + Ultra", after: "Evo (above Secret)", delta: "Adds a new ceiling — Evo runs on its own pity counter" },
      { field: "Evo rarity drop rate", before: "—", after: "~0.25% on Lucky Spins, ~0.005% on Normal", delta: "Roughly equivalent to Ultra odds" },
      { field: "New style", before: "Mikage (returning Secret)", after: "Encho (first-ever Evo, All-Rounder)", delta: "First Evo sets the template — Stretch mechanic extends hitboxes" },
      { field: "Pity track count", before: "1 (Secret)", after: "2 (Secret + Evo, separate counters)", delta: "Spinning for Encho did not progress Secret pity" },
    ],
  },
];


export const datamineSources: DatamineSource[] = [
  { label: "@Protori_ on X", url: "https://x.com/Protori_", kind: "Official", watchFor: "See posts and previews from the developer." },
  { label: "Official Discord announcements", url: siteConfig.officialLinks.discord, kind: "Official", watchFor: "Read official patch notes, event announcements, and new code rewards." },
  { label: "Roblox game page", url: siteConfig.officialLinks.roblox, kind: "Official", watchFor: "Open the game on Roblox and view its description and preview images." },
  { label: "Official Roblox group", url: siteConfig.officialLinks.group, kind: "Official", watchFor: "Visit the official Volleyball Legends group on Roblox." },
  { label: "Fandom Updates page", url: "https://volleyball-legends.fandom.com/wiki/Updates", kind: "Community", watchFor: "Community editors usually have a full writeup within 24–48 hours of release." },
  { label: "MrGuider patch recaps", url: "https://www.mrguider.org/", kind: "Community", watchFor: "Same-day blog-style patch recap with code list." },
  { label: "gamestratwiki", url: "https://gamestratwiki.com/", kind: "Community", watchFor: "Style-specific pages (first-look style breakdowns after release)." },
];

export const homepageFaq = [
  {
    question: "What is the latest Volleyball Legends update?",
    answer: `Update ${latestGameUpdate.updateNumber} was released on ${latestGameUpdate.releasedAt}. ${latestGameUpdate.summary} The new codes give 10 Lucky Style Spins and 5 Lucky Ability Spins.`,
  },
  {
    question: "Are the odds and style stats on this site official?",
    answer: "Update 101 announces a continuous 2× Lucky event from December 19, 2026 at 11:30 AM ET until 12:00 AM ET on January 1, 2027. During it, the chance of any Secret Style or Ability is 1%, with 100-spin Secret pity. Outside the announced event windows, the baseline is 0.5% and 200 spins. Other rarity odds and style stats may be community estimates. Secret pity guarantees the rarity, not a specific style or ability. Check the values shown in-game before spending spins.",
  },
  {
    question: "When will a limited style or ability return?",
    answer: "A past return is not a future schedule. The return calendar records dated banner history, but says 'not announced' until an official channel confirms the next window.",
  },
  {
    question: "Are codes guaranteed to work?",
    answer: "No. Codes can expire or be disabled without notice.",
  },
];

export const guideCards = [
  {
    title: "Beginner Guide",
    href: "/guides/beginner",
    description: "New to Volleyball Legends? Start here — leveling, early spins, role selection, and what to practice first.",
  },
  {
    title: "Clans",
    href: "/guides/clans",
    description: "Check the level 30 requirement, Clan capacity, ranked Clan Points and Clan Track rewards.",
  },
  {
    title: "AFK Mode",
    href: "/guides/afk-mode",
    description: "Find the 10-minute spin wheel and distinguish Lucky Spin rewards from the Moon Cloud Ball chance.",
  },
  {
    title: "Player Cards",
    href: "/guides/player-cards",
    description: "Find Christmas bundle cards, He’s Watchin’ profile art and the December 26 bundle deadline.",
  },
  {
    title: "Style & Ability Slots",
    href: "/guides/style-ability-slots",
    description: "See Gem prices, slot limits, and how to buy or gift additional slots.",
  },
  {
    title: "Pity System",
    href: "/guides/pity-system",
    description: "Secret pity thresholds, baseline and event chances, and how pity affects your spin plans.",
  },
  {
    title: "Patch Diff",
    href: "/patch-diff",
    description: "Historical before-and-after comparisons for Updates 63, 64, and 65.",
  },
  {
    title: "Next Update Tracker",
    href: "/next-update",
    description: "See the next weekly update window and catch up on the latest announced release.",
  },
  {
    title: "Top 100",
    href: "/guides/top-100",
    description: "Ranked progression advice for players pushing toward the top of the ladder.",
  },
  {
    title: "Ranks",
    href: "/guides/ranks",
    description: "Ranked unlocks, queue expectations, and the ranked system notes that matter past level gates.",
  },
  {
    title: "Discord",
    href: "/guides/discord",
    description: "Official Discord links — where code and update signals usually surface first.",
  },
  {
    title: "Tutorial",
    href: "/guides/tutorial",
    description: "General tutorial hub for players who do not know which exact guide they need yet.",
  },
  {
    title: "Controls",
    href: "/guides/controls",
    description: "PC, console, and mobile control flow for new players.",
  },
  {
    title: "How to Spike",
    href: "/guides/how-to-spike",
    description: "Timing, approach, tilt direction, and why clean contact matters more than flashy clips.",
  },
  {
    title: "How to Serve",
    href: "/guides/how-to-serve",
    description: "Power control, toss rhythm, jump serves, and how abilities like Curve Spike change serve plans.",
  },
  {
    title: "How to Set",
    href: "/guides/how-to-set",
    description: "Setter-first guide on tempo, positioning, and why readable sets win more than greedy dump plays.",
  },
  {
    title: "Best Binds",
    href: "/guides/best-binds",
    description: "Practical bind philosophy for PC and controller players.",
  },
  {
    title: "FPS Settings",
    href: "/guides/fps-settings",
    description: "How performance affects timing and what to tweak before you blame your style or ability.",
  },
  { title: "Cursed Tournament", href: "/guides/cursed-tournament", description: "The tournament and its shop have ended. Review placement rewards and past Challenger Token prices." },
];

export const toolCards = [
  {
    title: "Spin Budget Calculator",
    href: "/tools/spin-budget",
    description: "Estimate your chance of any Secret at normal or event rates.",
  },
  {
    title: "Style Compare",
    href: "/tools/style-compare",
    description: "Compare roles, mechanics, and limitations before choosing a style.",
  },
  {
    title: "Reroll Advisor",
    href: "/tools/reroll-advisor",
    description: "Check your target and slots, plan your budget, and save a reroll plan.",
  },
  {
    title: "Update Countdown",
    href: "/tools/update-countdown",
    description: "See the next scheduled update in your local time.",
  },
];

export function getStyle(slug: string) {
  if (slug === "kosumi") {
    const style = featuredStyles.find((entry) => entry.slug === "kyoshin")!;
    return { ...style, slug: "kosumi", name: "Kosumi" };
  }
  return featuredStyles.find((style) => style.slug === slug);
}

export function getAbility(slug: string) {
  return abilities.find((ability) => ability.slug === slug);
}

export function getUpdate(slug: string) {
  return updates.find((update) => update.slug === slug);
}
