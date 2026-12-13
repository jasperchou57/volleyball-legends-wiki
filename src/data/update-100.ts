// Official Update 100 announcement and follow-up, reviewed December 13, 2026.
// Release/event dates use US Eastern. Source review is not an in-game code test.
export const update100 = {
  updateNumber: 100,
  releasedAt: "December 12, 2026",
  lastVerified: "December 13, 2026",
  summary: "Update 100 adds Clans and an AFK spin wheel, and brings Timeskip Hinto back with Masteries. It also introduces three bundles, a 48-hour 2× Lucky event and three new codes.",
};

export const update100SourceUrl = "https://discord.com/channels/1328110081136398427/1328110082226913470/1581347730272428112";
export const update100HandoutSourceUrl = "https://discord.com/channels/1328110081136398427/1358889836098093180/1581356429573361735";
export const timeskipHintoEndsAt = "2026-12-19T11:30:00-05:00";

export const update100Clans = {
  minimumLevel: 30,
  startingMembers: 12,
  maximumMembers: 24,
  rewardedClans: 1000,
  firstSeasonEnd: "March 6",
};

export const update100CardBundles = [
  { id: "making-smores", name: "Smores Bundle", playerCard: "Making Smores", extra: "Burning Marshmallow ball" },
  { id: "campfire", name: "Campfire Bundle", playerCard: "Campfire", extra: "Campfire score effect and Firewood ball" },
];

export const update100SnowyMessBundle = {
  name: "A Snowy Mess Bundle",
  scoreEffect: "Snow Tsunami",
  ball: "Panic Snowball",
  emote: "Snow Plow",
  announcedStock: 5000,
};

export const update100GuideLinks: Record<string, { href: string; label: string }[]> = {
  clans: [{ href: "/guides/clans", label: "Clan requirements and rewards" }],
  "timeskip-hinto-return": [{ href: "/styles/timeskip-hinto", label: "TSH return and Masteries guide" }],
  "afk-spin-wheel": [{ href: "/guides/afk-mode#spin-wheel", label: "AFK wheel and reward guide" }],
  bundles: [{ href: "/guides/player-cards#update-100", label: "Making Smores and Campfire cards" }],
};

export const update100SecretEvents = [
  { id: "update-100-weekend", label: "2× Lucky Weekend", startsAt: "2026-12-12T11:30:00-05:00", endsAt: "2026-12-14T11:30:00-05:00" },
];

export const update100SectionIds = ["clans", "timeskip-hinto-return", "afk-spin-wheel", "bundles", "lucky-event", "spin-handout", "new-codes"];
export const update100Sections = [
  { title: "Clans: level 30 and ranked rewards", items: [
    "Create or join a Clan at level 30 or above. Clans initially have room for 12 members and can grow to 24, with a tag and emblem beside your name and on your profile.",
    "Earn Clan Points in ranked to unlock Clan Track rewards. The Top 1,000 clans receive rewards when the first Clan Season ends on March 6.",
  ] },
  { title: "Timeskip Hinto returns with Masteries", items: [
    "Timeskip Hinto (TSH) is back until December 19, 2026 at 11:30 AM ET. He also gets his own look and Masteries for extra rewards.",
    "Check the in-game Style pool before rolling. Secret pity guarantees the rarity, not Timeskip Hinto.",
  ] },
  { title: "AFK spin wheel", items: [
    "The AFK Place adds a 10-minute spin wheel with Lucky Spin rewards. Check the wheel in-game for reward details.",
  ] },
  { title: "Three new bundles", items: [
    "Smores Bundle: Burning Marshmallow ball and Making Smores player card.",
    "Campfire Bundle: Campfire score effect, Firewood ball and Campfire player card.",
    `${update100SnowyMessBundle.name}: ${update100SnowyMessBundle.scoreEffect} score effect, ${update100SnowyMessBundle.ball} ball and ${update100SnowyMessBundle.emote} emote. The announced stock is ${update100SnowyMessBundle.announcedStock.toLocaleString("en-US")} bundles; check the shop for remaining stock.`,
  ] },
  { title: "2× Lucky event: December 12–14", items: [
    "Runs from December 12 at 11:30 AM ET to December 14, 2026 at 11:30 AM ET (48 hours).",
    "During this window, the chance of rolling a Secret Style or Ability rises from 0.5% to 1%, and Secret pity drops from 200 to 100 spins. These rates are for the rarity, not a particular Style or Ability.",
  ] },
  { title: "Update-day spin handout — ended", items: [
    "The December 12 handout has ended. It was extended by one hour after a Roblox outage.",
    "This update-day handout was separate from the AFK spin wheel and code rewards.",
  ] },
  { title: "Three new codes", items: [
    "UPDATE_100: 5 Lucky Style Spins.",
    "TSH_IS_BACK: 5 Lucky Style Spins.",
    "CLANS: 5 Lucky Ability Spins.",
    "Total: 10 Lucky Style Spins and 5 Lucky Ability Spins.",
  ] },
];
