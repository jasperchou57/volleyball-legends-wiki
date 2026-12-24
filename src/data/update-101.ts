// Official Update 101 and Hotfix 101.1.0, reviewed December 20, 2026.
// Exact event times are converted from the observed Europe/Rome display to US Eastern.
export const update101 = {
  updateNumber: 101,
  releasedAt: "December 19, 2026",
  lastVerified: "December 20, 2026",
  summary: "Update 101 announces style returns throughout Christmas, starting with Timeskip Hinto and Timeskip Kyamo. It adds Christmas nametags and the STYLOTRON return screen, and returns Lead Feet to the Ability pool. It also adds three Christmas bundles, a continuous 2× Lucky event and three new codes.",
};

export const update101SourceUrl = "https://discord.com/channels/1328110081136398427/1328110082226913470/1583884229991735349";
export const update101HotfixSourceUrl = "https://discord.com/channels/1328110081136398427/1358889836098093180/1583952229944004650";
export const christmasStyleEndsAt = "2026-12-23T11:30:00-05:00";
// Christmas follow-ups use Eastern time. The 24-hour return starts as Kazana leaves.
export const christmasReturns = {
  updated: "December 24, 2026",
  kazanaSource: "https://discord.com/channels/1328110081136398427/1328110082226913470/1585347783139921950",
  christmasDaySource: "https://discord.com/channels/1328110081136398427/1358889836098093180/1585752284560621668",
  kazanaEndsAt: "2026-12-25T11:30:00-05:00",
  christmasDayEndsAt: "2026-12-26T11:30:00-05:00",
  kazanaWindow: "December 23–25, 2026 (ends at 11:30 AM ET)",
  nextWindow: "A 24-hour Style return runs from December 25 at 11:30 AM ET to December 26 at 11:30 AM ET.",
  surprise: "Look under the tree on Christmas morning, December 25, for a surprise.",
  summary: "Kazana returns for 48 hours, followed by a mystery Style for 24 hours on Christmas Day. Check STYLOTRON in the lobby for the countdown and hints.",
};

export const christmasReturnPosters = [
  {
    name: "Kazana",
    duration: "48 hours",
    dates: "Dec 23–25 · Ends at 11:30 AM ET",
    src: "/images/updates/update-101/kazana-57a06b58d253.webp",
    alt: "Kazana with white wings on the Holiday Hype return poster",
    source: christmasReturns.kazanaSource,
  },
  {
    name: "Mystery Style",
    duration: "24 hours",
    dates: "Dec 25–26 · Starts at 11:30 AM ET",
    src: "/images/updates/update-101/christmas-mystery-ee607e4337b4.webp",
    alt: "Three question marks teasing the Christmas Day Style return",
    source: christmasReturns.christmasDaySource,
  },
];

export function christmasReturnPhase(now: number | null) {
  if (now === null || now < Date.parse(christmasStyleEndsAt)) return "schedule";
  if (now < Date.parse(christmasReturns.kazanaEndsAt)) return "kazana";
  if (now < Date.parse(christmasReturns.christmasDayEndsAt)) return "christmas-day";
  return "ended";
}

export const christmasBundlesEndAt = "2026-12-26T11:30:00-05:00";
export const christmasBundlesDeadline = "December 26, 2026 at 11:30 AM ET";
export const update101Bundles: {
  id: string;
  name: string;
  items: { name: string; kind: string }[];
}[] = [
  { id: "candy-cane", name: "Candy Cane Bundle", items: [
    { name: "Swirly Candy", kind: "ball" },
    { name: "Candy Cane", kind: "player card" },
  ] },
  { id: "christmas-delivery", name: "Christmas Delivery Bundle", items: [
    { name: "Delivery", kind: "score effect" },
    { name: "Present Box", kind: "ball" },
    { name: "Presents for Everyone", kind: "player card" },
  ] },
  { id: "krampus", name: "Krampus Bundle", items: [
    { name: "Krampus Bag", kind: "score effect" },
    { name: "Evil Ornament", kind: "ball" },
    { name: "Secret Developer Coal Ball", kind: "ball" },
    { name: "He’s Watchin’", kind: "profile art" },
  ] },
];

export function christmasBundleContents(bundle: (typeof update101Bundles)[number]): string {
  return bundle.items.map(item => item.name.endsWith(" Ball") ? item.name : `${item.name} ${item.kind}`).join(", ");
}

export const update101SecretEvents = [
  { id: "update-101-christmas", label: "2× Lucky Christmas", startsAt: "2026-12-19T11:30:00-05:00", endsAt: "2027-01-01T00:00:00-05:00" },
];

// The announcement gives January 9, without an exact closing time.
export const update101AbilityPoolChange = "Lead Feet replaces Mag Pull in the Ability pool until January 9.";
export const update101AbilityNotices: Record<string, string> = {
  "lead-feet": `Update 101: ${update101AbilityPoolChange} Check the in-game pool before rolling.`,
  "magnetic-pull": "Update 101: Mag Pull is replaced in the Ability pool by Lead Feet until January 9.",
};
export const update101MagPullFix = {
  question: "Rolled Mag Pull after it left the pool?",
  action: "Join a new server and check whether you received Lead Feet instead.",
};
export const update101HotfixNotice = `${update101MagPullFix.question} ${update101MagPullFix.action}`;

export const update101GuideLinks: Record<string, { href: string; label: string }[]> = {
  "christmas-returns": [
    { href: "/style-return-dates#christmas-returns", label: "Check return dates" },
    { href: "/tools/style-compare?a=kazana", label: "Compare Kazana" },
  ],
  stylotron: [{ href: "/style-return-dates", label: "Announced return dates" }],
  "lead-feet-return": [{ href: "/abilities/lead-feet", label: "Lead Feet availability" }, { href: "/abilities/magnetic-pull", label: "Mag Pull pool change" }],
  bundles: [{ href: "/guides/player-cards#update-101", label: "Compare Christmas bundle contents" }],
  "lucky-event": [{ href: "/tools/spin-budget", label: "Estimate Secret-rarity odds" }, { href: "/guides/pity-system", label: "Secret pity guide" }],
};
export const update101SectionIds = ["christmas-returns", "christmas-presents", "stylotron", "lead-feet-return", "bundles", "lucky-event", "spin-handout", "new-codes"];
export const update101Sections = [
  { title: "Christmas Style returns", items: [
    "Timeskip Hinto and Timeskip Kyamo finished their return on December 23. Each returning Style comes with a Christmas nametag.",
  ] },
  { title: "Christmas morning surprise", items: [christmasReturns.surprise] },
  { title: "STYLOTRON return screen", items: [
    "The new STYLOTRON screen in the lobby shows returning styles, a countdown to the next return and hints about upcoming returns.",
  ] },
  { title: "Lead Feet returns", items: [
    update101AbilityNotices["lead-feet"],
    update101HotfixNotice,
  ] },
  { title: "Three Christmas bundles", items: [
    ...update101Bundles.map(bundle => `${bundle.name}: ${christmasBundleContents(bundle)}.`),
    `The announced bundle window ends ${christmasBundlesDeadline}. Check the shop for availability and prices.`,
  ] },
  { title: "Continuous 2× Lucky Christmas event", items: [
    "Runs non-stop from December 19, 2026 at 11:30 AM ET to 12:00 AM ET on January 1, 2027 (the start of January 1).",
    "Secret Style and Ability chances rise from 0.5% to 1%, and Secret pity drops from 200 to 100 spins. These rates are for the rarity, not a particular Style or Ability.",
  ] },
  { title: "Update-day spin handout — ended", items: [
    "The December 19 handout ran from 10:30 AM to 12:30 PM ET, every 10 minutes, with 13 Lucky Spins announced in total. It has ended.",
  ] },
  { title: "Three new codes", items: [
    "UPDATE_101: 5 Lucky Style Spins.",
    "MERRY_CHRISTMAS: 5 Lucky Style Spins.",
    "LEAD_FEET_IS_BACK: 5 Lucky Ability Spins.",
    "Total: 10 Lucky Style Spins and 5 Lucky Ability Spins.",
  ] },
];
