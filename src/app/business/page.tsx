import { Section } from "@/components/ui";
import {
  revenueStreams,
  unitEconomics,
  scaleTable,
  affinityPartners,
  equipmentBrands,
} from "@/data/partners";

export const metadata = { title: "Business Model — Staked" };

export default function BusinessPage() {
  const ue = unitEconomics;
  return (
    <>
      <Section
        eyebrow="Business model & financials"
        title="Eight revenue streams. ~57% gross margin."
        subtitle="Staked monetizes the same motivated user in eight independent ways — most of them pure margin or self-recruiting."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {revenueStreams.map((r) => (
            <div key={r.name} className="card p-5">
              <h3 className="text-sm font-bold text-white">{r.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{r.how}</p>
              <p className="mt-3 text-xs font-medium text-stake-400">{r.scale}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Unit economics */}
      <Section
        eyebrow="Unit economics"
        title="Per subscriber, per month"
        className="bg-ink-soft/40"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h3 className="font-semibold text-stake-400">Revenue</h3>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {ue.revenue.map((r) => (
                  <tr key={r.item} className="border-b border-ink-line/60">
                    <td className="py-2 text-slate-300">{r.item}</td>
                    <td className="py-2 text-right font-semibold text-white">${r.value.toFixed(2)}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 font-bold text-white">Total ARPU</td>
                  <td className="py-2 text-right font-bold text-stake-400">${ue.arpu.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-gold-400">Costs</h3>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {ue.costs.map((r) => (
                  <tr key={r.item} className="border-b border-ink-line/60">
                    <td className="py-2 text-slate-300">{r.item}</td>
                    <td className="py-2 text-right font-semibold text-white">(${Math.abs(r.value).toFixed(2)})</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 font-bold text-white">Total costs</td>
                  <td className="py-2 text-right font-bold text-gold-400">(${Math.abs(ue.totalCost).toFixed(2)})</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 card flex flex-col items-center justify-between gap-4 p-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <div className="text-sm text-slate-400">Gross profit per user / month</div>
            <div className="text-3xl font-bold text-stake-400">${ue.grossProfit.toFixed(2)}</div>
          </div>
          <div className="text-center sm:text-right">
            <div className="text-sm text-slate-400">Gross margin</div>
            <div className="text-3xl font-bold text-white">{ue.grossMargin}</div>
          </div>
        </div>
      </Section>

      {/* Scale table */}
      <Section eyebrow="Revenue at scale" title="The model compounds.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-line text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4">Subscribers</th>
                <th className="py-3 pr-4">Monthly revenue</th>
                <th className="py-3 pr-4">Monthly gross profit</th>
                <th className="py-3 pr-4">Annual gross profit</th>
                <th className="py-3">Est. EBITDA (annual)</th>
              </tr>
            </thead>
            <tbody>
              {scaleTable.map((r) => (
                <tr key={r.subs} className="border-b border-ink-line/60">
                  <td className="py-3 pr-4 font-bold text-white">{r.subs}</td>
                  <td className="py-3 pr-4 text-slate-300">{r.monthly}</td>
                  <td className="py-3 pr-4 text-stake-400">{r.monthlyGp}</td>
                  <td className="py-3 pr-4 text-slate-300">{r.annualGp}</td>
                  <td className="py-3 font-semibold text-white">{r.ebitda}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Affinity partner fees, corporate wellness and escrow float add
          $50K–$250K/month at scale — not shown above.
        </p>
      </Section>

      {/* Partners */}
      <Section
        id="partners"
        eyebrow="Affinity Partner Network"
        title="A zero-cost distribution channel into motivated audiences."
        className="bg-ink-soft/40"
        subtitle="Events, races, trips and brands send us their motivated users; we send them back fit, prepared, committed customers. No media buy. No ad spend. A $2,500–$10,000 annual integration fee covers listing and promotion."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-line text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4">Partner type</th>
                <th className="py-3 pr-4">Examples</th>
                <th className="py-3 pr-4">They promote Staked to</th>
                <th className="py-3">Raffle prize contribution</th>
              </tr>
            </thead>
            <tbody>
              {affinityPartners.map((p) => (
                <tr key={p.type} className="border-b border-ink-line/60 align-top">
                  <td className="py-3 pr-4 font-semibold text-white">{p.type}</td>
                  <td className="py-3 pr-4 text-slate-400">{p.examples}</td>
                  <td className="py-3 pr-4 text-slate-400">{p.promoteTo}</td>
                  <td className="py-3 text-stake-400">{p.prizes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <h3 className="text-sm font-semibold text-white">Equipment & brand partners</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {equipmentBrands.map((b) => (
              <span key={b} className="rounded-lg border border-ink-line px-3 py-1.5 text-sm text-slate-300">
                {b}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* Seed */}
      <Section eyebrow="Startup investment" title="$500K seed. Break-even at ~1,950 subscribers.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h3 className="font-semibold text-white">Seed funding — $500,000</h3>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {[
                  ["Platform & app development", "$200,000"],
                  ["Ambassador & program partnerships", "$100,000"],
                  ["Marketing & user acquisition", "$125,000"],
                  ["Legal, escrow setup & compliance", "$75,000"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-ink-line/60">
                    <td className="py-2 text-slate-300">{k}</td>
                    <td className="py-2 text-right font-semibold text-white">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card flex flex-col justify-center p-6">
            <h3 className="font-semibold text-white">Path to break-even</h3>
            <p className="mt-3 text-sm text-slate-400">
              Monthly fixed operating costs ~$50,000. At $25.70 gross profit per
              subscriber:
            </p>
            <div className="mt-4 rounded-lg bg-ink/50 p-4 text-center">
              <div className="text-sm text-slate-400">$50,000 / $25.70 =</div>
              <div className="text-3xl font-bold text-stake-400">1,946 subscribers</div>
              <div className="mt-1 text-xs text-slate-500">Target: break-even within 10 months of launch</div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
