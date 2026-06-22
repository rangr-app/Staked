import Link from "next/link";
import { Program } from "@/data/programs";
import { Badge, ProgressBar } from "./ui";

export function ProgramCard({ program: p }: { program: Program }) {
  return (
    <Link
      href={`/programs/${p.slug}`}
      className="card group relative flex flex-col overflow-hidden p-6 transition hover:border-stake-500/50"
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${p.accent} opacity-60 transition group-hover:opacity-100`}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-stake-400 ring-1 ring-ink-line">
              #{p.rank}
            </span>
            <Badge tone="slate">{p.category}</Badge>
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">{p.title}</h3>
          <p className="text-sm text-slate-400">{p.tagline}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.blurb}</p>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-400">
        <span>👤 {p.leader}</span>
        <span>🗓 {p.cadence}</span>
        <span>⏱ {p.duration}</span>
      </div>

      <div className="mt-5">
        <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
          <span>Probable popularity</span>
          <span>{p.popularity}%</span>
        </div>
        <ProgressBar value={p.popularity} />
      </div>

      <div className="mt-5 border-t border-ink-line/70 pt-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Prizes
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.prizes.map((prize) => (
            <span
              key={prize}
              className="rounded-md bg-ink/60 px-2 py-1 text-xs text-slate-300"
            >
              {prize}
            </span>
          ))}
        </div>
      </div>

      <span className="mt-5 text-sm font-semibold text-stake-400">
        Explore program →
      </span>
    </Link>
  );
}
