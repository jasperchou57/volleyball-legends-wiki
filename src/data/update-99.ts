// Official Update 99 announcement and artwork, reviewed December 6, 2026.
// Release and event dates use US Eastern; review dates use UTC.
// Announcement review is not an in-game code test.
export const update99 = {
  updateNumber: 99,
  releasedAt: "December 5, 2026",
  lastVerified: "December 6, 2026",
  summary: "Season 21 brings Christmas cosmetics, an Advent Calendar, two new maps and two bundles. Feiko returns, alongside a 48-hour 2× Lucky event and three new codes.",
};

export const update99SourceUrl = "https://discord.com/channels/1328110081136398427/1328110082226913470/1578810769443782656";
export const feikoEndsAt = "2026-12-19T11:30:00-05:00";

export const season21Rewards = {
  playerCards: ["Little Helper", "Knitted Scarf", "Season 21 Dynamic Ranked Card"],
  afkBall: { name: "Moon Cloud Ball", chance: "0.08%", mode: "AFK Mode" },
  snowday: { name: "Snowday Bundle", scoreEffect: "Snow Meteors", playerCard: "Buried" },
  winter: {
    name: "Winter Is Coming Bundle", scoreEffect: "Winter Is Coming", ball: "Pine Cone",
    profileArt: "Wintery Eve", emote: "Build a Snowman", announcedStock: 5000,
  },
};
export const update99SectionIds = ["season-21", "bundles", "feiko-return", "lucky-event", "spin-handout", "new-codes"];

export const update99SecretEvents = [
  { id: "update-99-weekend", label: "2× Lucky Weekend", startsAt: "2026-12-05T11:30:00-05:00", endsAt: "2026-12-07T11:30:00-05:00" },
];

export const update99Sections = [
  { title: "Season 21: Christmas", items: [
    "Season 21 introduces Christmas cosmetics and an Advent Calendar, with Winter Forest and Arctic Shipwreck maps.",
    "Score effects: Midnight, Ice Sculpture, Snowman Build and Season 21 Pro. Emotes: Gifting Collaborative Emote and Snowman Camo.",
    `Balls: Ice Cube, Knitted Ball, and Copper, Silver, Gold and Diamond Sleigh Bells. The ${season21Rewards.afkBall.name} is listed for ${season21Rewards.afkBall.mode} at ${season21Rewards.afkBall.chance}.`,
    `Player cards: ${season21Rewards.playerCards.join(", ")}. Jersey: Santa’s Little Helper.`,
  ] },
  { title: "Two new bundles", items: [
    `${season21Rewards.snowday.name}: ${season21Rewards.snowday.scoreEffect} score effect and ${season21Rewards.snowday.playerCard} player card.`,
    `${season21Rewards.winter.name}: ${season21Rewards.winter.scoreEffect} score effect, ${season21Rewards.winter.ball} ball, ${season21Rewards.winter.profileArt} profile art and ${season21Rewards.winter.emote} collaborative emote. The announcement lists a stock of ${season21Rewards.winter.announcedStock.toLocaleString("en-US")} bundles.`,
  ] },
  { title: "Feiko returns", items: [
    "Feiko returns following the community vote. The announced return ends December 19, 2026 at 11:30 AM ET.",
    "Check the current in-game Style pool before spending Lucky Style Spins. Secret pity does not guarantee Feiko.",
  ] },
  { title: "2× Lucky event: December 5–7", items: [
    "Runs from December 5 at 11:30 AM ET to December 7, 2026 at 11:30 AM ET (48 hours).",
    "During this window, the chance of any Secret Style or Ability rises from 0.5% to 1%, and Secret pity drops from 200 to 100 spins.",
  ] },
  { title: "Update-day spin handout — ended", items: [
    "The December 5 handout ran from 10:30 AM to 12:30 PM ET, with Lucky Style/Ability Spins every 10 minutes and 13 lucky spins in total. This handout was separate from code rewards.",
  ] },
  { title: "Three new codes", items: [
    "UPDATE_99: 5 Lucky Style Spins.",
    "SEASON_21: 5 Lucky Style Spins.",
    "LET_IT_SNOW: 5 Lucky Ability Spins.",
    "Total: 10 Lucky Style Spins and 5 Lucky Ability Spins.",
  ] },
];
