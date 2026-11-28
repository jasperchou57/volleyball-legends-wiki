import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Volleyball Legends Controls Guide",
  description:
    "Community-maintained Volleyball Legends controls guide for PC, controller, and mobile players looking for a clean starting layout.",
  alternates: { canonical: "/guides/controls" },
};

const controlCards = [
  {
    platform: "PC",
    notes: [
      "WASD movement and camera management are the first skill checks new players struggle with.",
      "Most community guides treat jump timing, spike timing, and dive reaction as the three key learning blocks.",
      "If your binds feel awkward, prioritize quick access to jump, dive, and your most-used ability rather than copying someone else exactly.",
    ],
  },
  {
    platform: "Controller",
    notes: [
      "Controller players benefit from simplifying camera movement and keeping jump timing consistent.",
      "If you are learning setter timing, test a slower camera sensitivity before changing everything else.",
      "Ranked players usually care more about clean reaction windows than flashy custom bind layouts.",
    ],
  },
  {
    platform: "Mobile",
    notes: [
      "Mobile players should keep the UI uncluttered and practice serve timing first because touch accuracy falls off under pressure.",
      "Move the camera and jump controls into positions that support repeated tilt inputs if you play high-skill spikers.",
      "If you are dropping inputs, reduce your screen clutter before blaming the style or ability.",
    ],
  },
];

export default function ControlsGuidePage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">Controls</span>
      </div>

      <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <h1 className="text-4xl font-heading font-black text-white md:text-5xl">
          Volleyball Legends Controls
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted md:text-lg">
          Controls vary by platform and personal preference. Start with a comfortable layout, then practice jump timing, serves, and reading the ball.
        </p>
      </section>

      <section className="mt-8 rounded-[2rem] border border-accent-teal/20 bg-accent-teal/10 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Replay controls</h2>
        <p className="mt-3 text-sm leading-7 text-slate-100">After each point, a replay vote appears for a few seconds. Press <strong>Z</strong> on PC, or click or tap <strong>Replay</strong> to vote. The point replays if most players in the match vote yes.</p>
        <p className="mt-3 text-sm leading-7 text-muted">To change the key, find <strong>Replay Vote</strong> in your in-game keybind settings.</p>
        <Link href="/updates/update-91" className="mt-4 inline-block text-accent-teal underline">Read about replays and match highlights</Link>
      </section>

      <section id="koruto-special" className="mt-8 scroll-mt-44 rounded-[2rem] border border-accent-teal/20 bg-accent-teal/10 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Koruto’s Special</h2>
        <p className="mt-3 text-sm leading-7 text-slate-100">Ground defensive actions, jump sets, spikes and serves load rounds. Load <strong>3 rounds</strong>, then use <strong>Special in midair</strong> to DRAW.</p>
        <p className="mt-3 text-sm leading-7 text-muted">Check the Special input for your device in-game. A 3-round shot is slow; a full 6 fires faster than a normal spike. Aiming farther reduces accuracy.</p>
        <Link href="/styles/koruto#draw" className="mt-4 inline-block text-accent-teal underline">Read the Koruto DRAW guide</Link>
      </section>

      <section id="riku-special" className="mt-8 scroll-mt-44 rounded-[2rem] border border-accent-teal/20 bg-accent-teal/10 p-6">
        <h2 className="text-2xl font-heading font-bold text-white">Riku’s Special</h2>
        <p className="mt-3 text-sm leading-7 text-slate-100">
          With Riku equipped, spike to charge <strong>REBOUND</strong>. Update 97 reduces the requirement by one spike. Use <strong>Special</strong> once charged to raise the hologram walls.
          Either team’s ball can bounce off them. The walls break after one bounce.
        </p>
        <p className="mt-3 text-sm leading-7 text-muted">Check the <strong>Special</strong> input for your device in the game’s controls.</p>
        <Link href="/styles/riku#rebound" className="mt-4 inline-block text-accent-teal underline">Read the Riku REBOUND guide</Link>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {controlCards.map((card) => (
          <div key={card.platform} className="rounded-[2rem] border border-border bg-surface/80 p-6">
            <h2 className="text-2xl font-heading font-bold text-white">{card.platform}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              {card.notes.map((note) => (
                <li key={note} className="rounded-2xl border border-white/10 bg-background/65 px-4 py-3">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs leading-5 text-muted">
        Check your in-game settings for the controls available on your platform.
      </p>
    </div>
  );
}
