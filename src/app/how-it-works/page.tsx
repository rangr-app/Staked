import { Section, Badge } from "@/components/ui";
import { stakeTiers } from "@/data/staking";
import { includedPlatforms } from "@/data/dashboard";

export const metadata = { title: "How It Works — Staked" };

export default function HowItWorksPage() {
  return (
    <>
      {/* Subscription */}
      <Section
        eyebrow="The subscription — $39/month"
        title="One price. Everything."
        subtitle="The $39 delivers $60–80 in real platform value alone — then layers programs, meal plans and member benefits on top."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              t: "Platform Access",
              d: "Peloton Digital, MyFitnessPal Premium, iFIT, Garmin Connect and 15+ more — all included. Already own a Peloton? Staked layers on top. No duplicate charges.",
            },
            {
              t: "Programs + Meal Plans",
              d: "Every program included — Lose 30, Ride Ready, Ski Ready, Guitar in 90 and more each season. Weekly meal plans with shopping lists synced to MyFitnessPal.",
            },
            {
              t: "Member Benefits",
              d: "Active members unlock partner pricing: 10–20% off Whoop, Volkl, Specialized, Martin, Yeti and more. Hit your goal and discounts deepen further.",
            },
          ].map((c) => (
            <div key={c.t} className="card p-6">
              <h3 className="text-lg font-semibold text-white">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {includedPlatforms.map((p) => (
            <Badge key={p} tone="slate">{p}</Badge>
          ))}
        </div>
      </Section>

      {/* Stake table */}
      <Section
        eyebrow="The stake — your money. All of it. In escrow."
        title="The stake is not a fee."
        subtitle="At enrollment you pay a small flat commitment fee — Staked's only charge on the stake. Your full stake sits untouched in escrow until the program ends."
        className="bg-ink-soft/40"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-line text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4">Stake</th>
                <th className="py-3 pr-4">Commitment fee</th>
                <th className="py-3 pr-4">Into escrow (100%)</th>
                <th className="py-3 pr-4">Tickets on win</th>
                <th className="py-3">Draws</th>
              </tr>
            </thead>
            <tbody>
              {stakeTiers.map((t) => (
                <tr key={t.stake} className="border-b border-ink-line/60">
                  <td className="py-3 pr-4 text-lg font-bold text-white">${t.stake}</td>
                  <td className="py-3 pr-4 text-slate-300">${t.commitmentFee}</td>
                  <td className="py-3 pr-4 text-stake-400">${t.intoEscrow}</td>
                  <td className="py-3 pr-4 text-slate-300">{t.tickets}</td>
                  <td className="py-3 text-slate-400">{t.draws}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Win / Miss */}
      <Section eyebrow="Day 120" title="Two outcomes. Both give.">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card border-stake-500/40 p-6">
            <h3 className="text-xl font-bold text-stake-400">You hit your goal</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>1. Your full stake is returned — every dollar.</li>
              <li>2. Raffle tickets earned: 1 per $100 staked.</li>
            </ul>
            <div className="mt-4 space-y-2 text-sm">
              <div className="rounded-lg bg-ink/50 p-3">
                <strong className="text-white">Cash Back + Tickets</strong> — keep all your money, stay in all draws.
              </div>
              <div className="rounded-lg bg-ink/50 p-3">
                <strong className="text-white">Prize Upgrade + Tickets</strong> — convert into 20–25% more in brand merch.
              </div>
              <div className="rounded-lg bg-ink/50 p-3">
                <strong className="text-white">Donate + Double Tickets</strong> — give to charity (tax deductible), earn 2× tickets.
              </div>
            </div>
          </div>

          <div className="card border-gold-400/40 p-6">
            <h3 className="text-xl font-bold text-gold-400">You miss your goal</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Your full stake goes directly to the charity you chose on Day 1. A
              tax-deductible donation receipt arrives within 24 hours.
            </p>
            <blockquote className="mt-4 rounded-lg border-l-2 border-gold-400 bg-ink/50 p-4 text-sm italic text-slate-200">
              &ldquo;Your $500 provided 374 meals to children at St. Jude&apos;s.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-slate-400">
              That is not a fine. That is a face. It changes the math on quitting.
            </p>
          </div>
        </div>
        <p className="mt-8 text-center text-slate-400">
          Staked donates 3% of revenue to charity regardless.{" "}
          <span className="text-white">Because giving is unconditional.</span>
        </p>
      </Section>
    </>
  );
}
