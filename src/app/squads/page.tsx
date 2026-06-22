import { Section } from "@/components/ui";
import { SquadLeaderboard } from "@/components/SquadLeaderboard";
import { squadPrizeMenu, squad } from "@/data/squads";

export const metadata = { title: "Squads — Staked" };

export default function SquadsPage() {
  const pot = squad.members.length * squad.potPerMember;
  return (
    <>
      <Section
        eyebrow="Squads"
        title="Five friends. One leaderboard. Pre-selected prizes."
        subtitle="Up to 5 friends join the same program. Each pays their own subscription + optional individual stake + a Squad Pot contribution ($50–$150 each). Staked takes 10% of the pot."
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <SquadLeaderboard />

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold text-white">Two tracks, run at once</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-lg bg-ink/50 p-3">
                  <strong className="text-stake-400">Personal Track</strong>
                  <p className="text-slate-400">Did you hit your goal? Determines your individual stake outcome.</p>
                </div>
                <div className="rounded-lg bg-ink/50 p-3">
                  <strong className="text-gold-400">Squad Track</strong>
                  <p className="text-slate-400">How do you rank vs. your friends? Determines who wins the prizes.</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                The two are independent — everyone competes all the way to Day 120.
              </p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white">This squad&apos;s pot</h3>
                <span className="text-lg font-bold text-stake-400">${pot}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {squad.members.length} members × ${squad.potPerMember} · Staked fee ${(pot * 0.1).toFixed(0)}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Pre-selected prizes"
        title="Captain picks from a prize menu at squad creation."
        className="bg-ink-soft/40"
        subtitle="Based on pot size. 1st place takes the main prize, 2nd place the runner-up. Winners may take the cash equivalent if preferred."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {squadPrizeMenu.map((m) => (
            <div key={m.range} className="card flex items-center justify-between p-5">
              <div className="font-bold text-white">{m.range}</div>
              <div className="text-right text-sm text-slate-400">{m.prizes}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
