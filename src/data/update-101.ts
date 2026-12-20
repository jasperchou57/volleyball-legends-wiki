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

export const update101SecretEvents = [
  { id: "update-101-christmas", label: "2× Lucky Christmas", startsAt: "2026-12-19T11:30:00-05:00", endsAt: "2027-01-01T00:00:00-05:00" },
];

// The announcement gives January 9, without an exact closing time.
export const update101AbilityNotices: Record<string, string> = {
  "lead-feet": "Update 101: Lead Feet replaces Mag Pull in the Ability pool until January 9. Check the in-game pool before rolling.",
  "magnetic-pull": "Update 101: Mag Pull is replaced in the Ability pool by Lead Feet until January 9.",
};
export const update101HotfixNotice = "Rolled Mag Pull after the Update 101 pool change? Hotfix 101.1.0 says affected rolls should grant Lead Feet. Check again in a new server.";

export const update101GuideLinks: Record<string, { href: string; label: string }[]> = {
  "christmas-returns": [
    { href: "/styles/timeskip-hinto", label: "TSH guide" },
    { href: "/styles/timeskip-kyamo", label: "TSK guide" },
    { href: "/tools/style-compare?a=timeskip-hinto&b=timeskip-kyamo", label: "Compare TSH and TSK" },
  ],
  stylotron: [{ href: "/style-return-dates", label: "Announced return dates" }],
  "lead-feet-return": [{ href: "/abilities/lead-feet", label: "Lead Feet availability" }, { href: "/abilities/magnetic-pull", label: "Mag Pull pool change" }],
  "lucky-event": [{ href: "/tools/spin-budget", label: "Estimate Secret-rarity odds" }, { href: "/guides/pity-system", label: "Secret pity guide" }],
};
export const update101SectionIds = ["christmas-returns", "stylotron", "lead-feet-return", "bundles", "lucky-event", "spin-handout", "new-codes"];
export const update101Sections = [
  { title: "Christmas style returns: TSH and TSK", items: [
    "Timeskip Hinto (TSH) and Timeskip Kyamo (TSK) return until December 23, 2026 at 11:30 AM ET. Each returning style comes with a Christmas nametag.",
    "Check the Style pool before rolling. Secret pity guarantees the rarity, not TSH or TSK.",
    "More styles will return over Christmas. Check STYLOTRON in the lobby for the next return and hints.",
  ] },
  { title: "STYLOTRON return screen", items: [
    "The new STYLOTRON screen in the lobby shows returning styles, a countdown to the next return and hints about upcoming returns.",
  ] },
  { title: "Lead Feet returns; Mag Pull hotfix", items: [
    update101AbilityNotices["lead-feet"],
    "The announcement gives no exact January 9 closing time.",
    update101HotfixNotice,
  ] },
  { title: "Three Christmas bundles", items: [
    "Candy Cane Bundle: Swirly Candy ball and Candy Cane player card.",
    "Christmas Delivery Bundle: Delivery score effect, Present Box ball and Presents for Everyone player card.",
    "Krampus Bundle: Krampus Bag score effect, Evil Ornament ball, Secret Developer Coal Ball and He’s Watchin’ profile art.",
    "The announced bundle window ends December 26, 2026 at 11:30 AM ET. Check the shop for availability and prices.",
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
