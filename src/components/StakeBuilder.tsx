"use client";

import { useMemo, useState } from "react";
import { stakeTiers, commitmentFeeFor, ticketsFor } from "@/data/staking";
import { charities, impactSentence } from "@/data/charities";
import { OutcomeSimulator } from "./OutcomeSimulator";

type Step = "stake" | "charity" | "review" | "done";

export function StakeBuilder({ programTitle }: { programTitle: string }) {
  const [step, setStep] = useState<Step>("stake");
  const [stake, setStake] = useState<number>(300);
  const [charityId, setCharityId] = useState<string>(charities[0].id);

  const fee = useMemo(() => commitmentFeeFor(stake), [stake]);
  const tickets = useMemo(() => ticketsFor(stake), [stake]);

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-ink-line bg-ink-soft/60 px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">Set your stake</h3>
          <span className="text-xs text-slate-500">{programTitle}</span>
        </div>
        <Steps step={step} />
      </div>

      <div className="p-6">
        {step === "stake" && (
          <div className="space-y-5">
            <p className="text-sm text-slate-400">
              The stake isn&apos;t a fee — it goes entirely into escrow. You pay
              only a small flat commitment fee at enrollment.
            </p>

            <div className="grid grid-cols-2 gap-2">
              {stakeTiers.map((t) => (
                <button
                  key={t.stake}
                  onClick={() => setStake(t.stake)}
                  className={`rounded-xl border p-3 text-left transition ${
                    stake === t.stake
                      ? "border-stake-500 bg-stake-500/10"
                      : "border-ink-line hover:border-stake-500/50"
                  }`}
                >
                  <div className="text-lg font-bold text-white">${t.stake}</div>
                  <div className="text-xs text-slate-400">
                    {t.tickets} ticket{t.tickets > 1 ? "s" : ""}
                  </div>
                </button>
              ))}
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
                <span>Custom amount</span>
                <span className="font-semibold text-white">${stake}</span>
              </div>
              <input
                type="range"
                min={50}
                max={500}
                step={25}
                value={stake}
                onChange={(e) => setStake(Number(e.target.value))}
                className="w-full accent-stake-500"
              />
            </div>

            <Summary stake={stake} fee={fee} tickets={tickets} />

            <button className="btn-primary w-full" onClick={() => setStep("charity")}>
              Choose your charity →
            </button>
          </div>
        )}

        {step === "charity" && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">
              Pick the cause your stake supports if you miss your goal — and that
              Staked donates to on your behalf either way. Chosen on Day 1.
            </p>
            <div className="space-y-2">
              {charities.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCharityId(c.id)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                    charityId === c.id
                      ? "border-stake-500 bg-stake-500/10"
                      : "border-ink-line hover:border-stake-500/50"
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{c.name}</div>
                    <div className="text-xs text-slate-400">{c.cause}</div>
                  </div>
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full border ${
                      charityId === c.id
                        ? "border-stake-500 bg-stake-500 text-ink"
                        : "border-ink-line"
                    }`}
                  >
                    {charityId === c.id ? "✓" : ""}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="btn-ghost flex-1" onClick={() => setStep("stake")}>
                ← Back
              </button>
              <button className="btn-primary flex-1" onClick={() => setStep("review")}>
                Review →
              </button>
            </div>
          </div>
        )}

        {step === "review" && (
          <div className="space-y-5">
            <Summary stake={stake} fee={fee} tickets={tickets} />
            <div className="rounded-xl border border-ink-line p-4 text-sm">
              <div className="text-slate-400">Your charity</div>
              <div className="font-semibold text-white">
                {charities.find((c) => c.id === charityId)?.name}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                If you miss: {impactSentence(charityId, stake)}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="btn-ghost flex-1" onClick={() => setStep("charity")}>
                ← Back
              </button>
              <button className="btn-primary flex-1" onClick={() => setStep("done")}>
                Lock in my stake
              </button>
            </div>
            <p className="text-center text-[11px] text-slate-600">
              Demo only — no payment is processed.
            </p>
          </div>
        )}

        {step === "done" && (
          <div className="space-y-5">
            <div className="rounded-xl border border-stake-500/40 bg-stake-500/10 p-4 text-center">
              <div className="text-2xl">🔒</div>
              <div className="mt-1 font-semibold text-white">
                ${stake} locked into escrow
              </div>
              <div className="text-xs text-slate-300">
                You&apos;re enrolled in {programTitle}. {tickets} raffle ticket
                {tickets > 1 ? "s" : ""} reserved.
              </div>
            </div>
            <OutcomeSimulator stake={stake} tickets={tickets} charityId={charityId} />
            <button
              className="btn-ghost w-full"
              onClick={() => setStep("stake")}
            >
              Start over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Steps({ step }: { step: Step }) {
  const order: Step[] = ["stake", "charity", "review", "done"];
  const idx = order.indexOf(step);
  return (
    <div className="mt-3 flex gap-1.5">
      {order.map((s, i) => (
        <div
          key={s}
          className={`h-1 flex-1 rounded-full ${
            i <= idx ? "bg-stake-500" : "bg-ink-line"
          }`}
        />
      ))}
    </div>
  );
}

function Summary({
  stake,
  fee,
  tickets,
}: {
  stake: number;
  fee: number;
  tickets: number;
}) {
  const rows = [
    { label: "Your stake", value: `$${stake}`, hint: "100% into escrow" },
    { label: "Commitment fee", value: `$${fee}`, hint: "Staked's only charge" },
    { label: "Into escrow", value: `$${stake}`, hint: "Held in T-bills until the program ends" },
    {
      label: "Raffle tickets on win",
      value: `${tickets}`,
      hint: "1 per $100 staked",
    },
  ];
  return (
    <div className="rounded-xl border border-ink-line bg-ink/40 p-4">
      <table className="w-full text-sm">
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-ink-line/60 last:border-0">
              <td className="py-2 text-slate-400">
                {r.label}
                <div className="text-[11px] text-slate-600">{r.hint}</div>
              </td>
              <td className="py-2 text-right font-semibold text-white">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
