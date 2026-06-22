"use client";

import { useState } from "react";
import { winChoices, WinChoice } from "@/data/staking";
import { impactSentence } from "@/data/charities";

type Outcome = null | "win" | "miss";

export function OutcomeSimulator({
  stake,
  tickets,
  charityId,
}: {
  stake: number;
  tickets: number;
  charityId: string;
}) {
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [choice, setChoice] = useState<WinChoice>("donate");

  return (
    <div className="rounded-xl border border-ink-line p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Simulate Day 120
      </div>
      <p className="mt-1 text-sm text-slate-400">
        See what happens either way. Demo only.
      </p>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => setOutcome("win")}
          className={`flex-1 rounded-lg border py-2 text-sm font-semibold transition ${
            outcome === "win"
              ? "border-stake-500 bg-stake-500/15 text-stake-300"
              : "border-ink-line text-slate-300 hover:border-stake-500/50"
          }`}
        >
          I hit my goal
        </button>
        <button
          onClick={() => setOutcome("miss")}
          className={`flex-1 rounded-lg border py-2 text-sm font-semibold transition ${
            outcome === "miss"
              ? "border-gold-400 bg-gold-400/15 text-gold-400"
              : "border-ink-line text-slate-300 hover:border-gold-400/50"
          }`}
        >
          I missed
        </button>
      </div>

      {outcome === "win" && (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-stake-300">
            🎉 Your full ${stake} comes back. Now choose:
          </p>
          <div className="space-y-2">
            {winChoices.map((c) => (
              <button
                key={c.id}
                onClick={() => setChoice(c.id)}
                className={`block w-full rounded-lg border p-3 text-left text-sm transition ${
                  choice === c.id
                    ? "border-stake-500 bg-stake-500/10"
                    : "border-ink-line hover:border-stake-500/50"
                }`}
              >
                <div className="font-semibold text-white">{c.title}</div>
                <div className="text-xs text-slate-400">{c.detail}</div>
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-ink/50 p-3 text-sm text-slate-300">
            You keep your stake and walk away with{" "}
            <span className="font-semibold text-white">
              {tickets * (winChoices.find((c) => c.id === choice)?.ticketMultiplier ?? 1)}{" "}
              raffle tickets
            </span>
            {choice === "prize" && " (or 20–25% more in brand gear)"}
            {choice === "donate" &&
              ` — and ${impactSentence(charityId, stake).toLowerCase()}`}
            .
          </div>
        </div>
      )}

      {outcome === "miss" && (
        <div className="mt-4 space-y-3">
          <div className="rounded-lg border border-gold-400/30 bg-gold-400/10 p-3 text-sm text-slate-200">
            Your full ${stake} goes directly to the charity you chose on Day 1.
            A tax-deductible receipt arrives within 24 hours.
          </div>
          <p className="text-sm text-slate-300">{impactSentence(charityId, stake)}</p>
          <p className="text-xs text-slate-500">
            That is not a fine. That is a face. It changes the math on quitting.
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-[11px] text-slate-600">
        Either way, Staked donates 3% of revenue to charity. Winning is still
        giving.
      </p>
    </div>
  );
}
