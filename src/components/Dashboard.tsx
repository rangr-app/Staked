"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  memberEnrollment,
  todaysTasks as initialTasks,
  connectedDevices,
  Task,
} from "@/data/dashboard";
import { getCharity } from "@/data/charities";
import { ProgressBar, Badge } from "./ui";

export function Dashboard() {
  const e = memberEnrollment;
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const charity = getCharity(e.charityId);

  const completed = tasks.filter((t) => t.done).length;
  const dayProgress = Math.round((completed / tasks.length) * 100);

  const weightLost = e.startWeight - e.currentWeight;
  const weightGoal = e.startWeight - e.targetWeight;

  const daysLeft = e.totalDays - e.day;

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  const statusTone = useMemo(
    () => (dayProgress === 100 ? "stake" : dayProgress >= 60 ? "gold" : "slate"),
    [dayProgress],
  ) as "stake" | "gold" | "slate";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Member demo · {e.programTitle}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Day {e.day} <span className="text-slate-500">of {e.totalDays}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">{daysLeft} days to go · 🔥 {e.streak}-day streak</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge tone="stake">${e.stake} in escrow</Badge>
          <Badge tone="gold">{e.raffleTickets} raffle tickets</Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's accountability */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white">Today&apos;s accountability</h2>
            <Badge tone={statusTone}>{completed}/{tasks.length} done</Badge>
          </div>
          <div className="mt-3">
            <ProgressBar value={dayProgress} tone={statusTone} />
          </div>
          <ul className="mt-5 space-y-2">
            {tasks.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => toggle(t.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                    t.done
                      ? "border-stake-500/40 bg-stake-500/5"
                      : "border-ink-line hover:border-stake-500/40"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs ${
                      t.done
                        ? "border-stake-500 bg-stake-500 text-ink"
                        : "border-ink-line text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className="flex-1">
                    <span className={`block text-sm font-medium ${t.done ? "text-slate-400 line-through" : "text-white"}`}>
                      {t.label}
                    </span>
                    <span className="block text-xs text-slate-500">{t.detail}</span>
                  </span>
                  <Badge tone="slate">{t.source}</Badge>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Goal progress */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-white">{e.goalLabel}</h2>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <div className="text-3xl font-bold text-white">{weightLost} lbs</div>
                <div className="text-xs text-slate-500">of {weightGoal} lbs lost</div>
              </div>
              <div className="text-right text-sm text-slate-400">
                {e.currentWeight} → <span className="text-stake-400">{e.targetWeight}</span> lbs
              </div>
            </div>
            <div className="mt-4">
              <ProgressBar value={e.goalProgress} />
              <div className="mt-1 text-right text-xs text-slate-500">{e.goalProgress}% there</div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-white">Your stake</h2>
            <p className="mt-2 text-sm text-slate-400">
              ${e.stake} held in escrow. Hit your goal and it all comes back —
              plus {e.raffleTickets} raffle tickets.
            </p>
            <div className="mt-3 rounded-lg bg-ink/50 p-3 text-xs text-slate-400">
              If you miss, your stake supports{" "}
              <span className="text-white">{charity?.name}</span>.
            </div>
          </div>
        </div>
      </div>

      {/* Connected devices */}
      <div className="card p-6">
        <h2 className="font-semibold text-white">Connected platforms</h2>
        <p className="text-sm text-slate-400">Everything auto-tracks. No manual logging.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {connectedDevices.map((d) => (
            <div key={d.name} className="flex items-center justify-between rounded-xl border border-ink-line p-3">
              <div>
                <div className="text-sm font-medium text-white">{d.name}</div>
                <div className="text-xs text-slate-500">{d.metric}</div>
              </div>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  d.status === "synced"
                    ? "bg-stake-500"
                    : d.status === "syncing"
                      ? "bg-gold-400 animate-pulse"
                      : "bg-slate-600"
                }`}
                title={d.status}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/squads" className="btn-ghost">See my squad →</Link>
        <Link href="/programs" className="btn-primary">Add another goal</Link>
      </div>
    </div>
  );
}
