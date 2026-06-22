import { notFound } from "next/navigation";
import Link from "next/link";
import { getProgram, programs } from "@/data/programs";
import { Badge, ProgressBar } from "@/components/ui";
import { StakeBuilder } from "@/components/StakeBuilder";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getProgram(params.slug);
  return { title: p ? `${p.title} — Staked` : "Program — Staked" };
}

export default function ProgramDetail({ params }: { params: { slug: string } }) {
  const program = getProgram(params.slug);
  if (!program) notFound();

  return (
    <article>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink-line">
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${program.accent}`} />
        <div className="container-x py-14">
          <Link href="/programs" className="text-sm text-slate-400 hover:text-white">
            ← All programs
          </Link>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-bold text-stake-400 ring-1 ring-ink-line">
              #{program.rank}
            </span>
            <Badge tone="slate">{program.category}</Badge>
            <span className="text-sm text-slate-400">{program.cadence} · {program.duration}</span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {program.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-300">{program.blurb}</p>
          <p className="mt-3 text-sm text-slate-400">Led by {program.leader}</p>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-6">
            {program.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-2xl font-bold text-white">{m.value}</div>
                <div className="text-xs text-slate-400">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_minmax(380px,440px)]">
        {/* Left: details */}
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-bold text-white">What you&apos;ll do</h2>
            <ul className="mt-4 space-y-3">
              {[
                "Join a cohort matched to your start date and goal.",
                "Follow a weekly plan built by your program leader.",
                "Connect your devices — workouts, steps, weight and heart rate sync automatically.",
                "Get daily accountability and a coach check-in.",
                "Hit the program → earn raffle tickets for the prizes below.",
              ].map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-stake-500/15 text-xs font-bold text-stake-400">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-slate-300">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold text-white">Probable popularity</span>
              <span className="text-slate-400">{program.popularity}%</span>
            </div>
            <ProgressBar value={program.popularity} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">Prize pool</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {program.prizes.map((prize) => (
                <span key={prize} className="card px-3 py-2 text-sm text-slate-200">
                  🎟 {prize}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: stake builder */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <StakeBuilder programTitle={program.title} />
        </div>
      </div>
    </article>
  );
}
