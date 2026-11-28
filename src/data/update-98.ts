// Read in Chrome reese: review-notes/update-98-2026-11-29.json.
// Event display dates use US Eastern. Source review is not an in-game test.
export const update98 = {
  updateNumber: 98,
  releasedAt: "November 28, 2026",
  lastVerified: "November 28, 2026",
  summary: "Koruto joins as a Secret style with a round-loading DRAW mechanic. Update 98 also announces a 48-hour 2× Lucky event, a spin handout, and three new codes.",
};

export const update98SourceUrl = "https://discord.com/channels/1328110081136398427/1328110082226913470/1576274628412969084";
export const korutoEndsAt = "2026-12-12T11:30:00-05:00";
export const korutoMechanic = "Ground defensive actions, jump sets, spikes and serves load rounds. Load 3 rounds, then press Special in midair to DRAW.";
export const korutoConstraint = "A 3-round shot is slow; a full 6-round shot fires faster than a normal spike. Aiming farther reduces accuracy.";

export const update98SecretEvents = [
  { id: "update-98-weekend", label: "2× Lucky Weekend", startsAt: "2026-11-28T11:30:00-05:00", endsAt: "2026-11-30T11:30:00-05:00" },
];

export const update98Sections = [
  { title: "New Secret style: Koruto", items: [korutoMechanic, korutoConstraint, "Koruto’s announced availability ends December 12, 2026 at 11:30 AM ET."] },
  { title: "2× Lucky event: November 28–30", items: ["Runs from November 28 at 11:30 AM ET to November 30, 2026 at 11:30 AM ET (48 hours).", "During this window, Chances of any Secret Style or Ability rise from 0.5% to 1%, and Secret pity drops from 200 to 100 spins."] },
  { title: "Update-day spin handout", items: ["The handout is announced for November 28 from 10:30 AM to 12:30 PM ET: Lucky Style/Ability Spins every 10 minutes, 13 in total. This is separate from code rewards."] },
  { title: "Three new codes", items: ["UPDATE_98: 5 Lucky Style Spins.", "KORUTO: 5 Lucky Style Spins.", "HIGH_NOON: 5 Lucky Ability Spins.", "Total: 10 Lucky Style Spins and 5 Lucky Ability Spins."] },
];
