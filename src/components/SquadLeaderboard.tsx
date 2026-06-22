"use client";

import { useState } from "react";
import { squad as initialSquad, SquadMember } from "@/data/squads";
import { ProgressBar } from "./ui";

const medal = ["🥇", "🥈", "🥉"];

export function SquadLeaderboard() {
  const [members, setMembers] = useState<SquadMember[]>(initialSquad.members);

  // "Log a day" bumps the YOU member to demo the live leaderboard re-sorting.
  function logDay() {
    setMembers((prev) =>
      prev.map((m) =>
        m.you
          ? {
              ...m,
              points: m.points + 45,
              streak: m.streak + 1,
              progress: Math.min(100, m.progress + 2),
            }
          : m,
      ),
    );
  }

  const ranked = [...members].sort((a, b) => b.points - a.points);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-ink-line bg-ink-soft/60 px-6 py-4">
        <div>
          <h3 className="font-semibold text-white">{initialSquad.name}</h3>
          <p className="text-xs text-slate-500">
            {initialSquad.programTitle} · Day {initialSquad.day} of {initialSquad.totalDays}
          </p>
        </div>
        <button onClick={logDay} className="btn-primary px-4 py-2 text-xs">
          Log today
        </button>
      </div>

      <ul className="divide-y divide-ink-line/60">
        {ranked.map((m, i) => (
          <li
            key={m.name}
            className={`flex items-center gap-4 px-6 py-4 ${
              m.you ? "bg-stake-500/5" : ""
            }`}
          >
            <span className="w-6 text-center text-lg">{medal[i] ?? i + 1}</span>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold ${
                m.you ? "bg-stake-500 text-ink" : "bg-ink text-slate-300 ring-1 ring-ink-line"
              }`}
            >
              {m.avatar}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="truncate text-sm font-semibold text-white">
                  {m.name}
                  {m.you && <span className="ml-2 text-xs text-stake-400">you</span>}
                </span>
                <span className="text-sm font-bold text-white">{m.points}</span>
              </div>
              <div className="mt-1.5">
                <ProgressBar value={m.progress} tone={m.you ? "stake" : "slate"} />
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                <span>{m.progress}% to personal goal</span>
                <span>🔥 {m.streak}-day streak</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 divide-x divide-ink-line border-t border-ink-line text-sm">
        <div className="p-4">
          <div className="text-xs text-slate-500">🥇 1st place</div>
          <div className="font-medium text-white">{initialSquad.prizeFirst}</div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">🥈 2nd place</div>
          <div className="font-medium text-white">{initialSquad.prizeSecond}</div>
        </div>
      </div>
    </div>
  );
}
