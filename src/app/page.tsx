import Link from "next/link";
import { Section, Stat, Badge } from "@/components/ui";
import { ProgramCard } from "@/components/ProgramCard";
import { programs } from "@/data/programs";
import { markets } from "@/data/partners";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-grid-faint [background-size:48px_48px] opacity-40" />
        <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
          <Badge tone="stake">The world&apos;s first commitment platform</Badge>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Set the goal. Put money on it.{" "}
            <span className="text-stake-400">Hit it</span> — or give to a cause
            you believe in.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            One flat subscription — <strong className="text-white">$39 a month</strong> — unlocks
            20+ premier fitness and learning platforms, expert-led programs, meal
            planning, and a daily accountability system with real teeth.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/programs" className="btn-primary px-7 py-3 text-base">
              Start a goal
            </Link>
            <Link href="/how-it-works" className="btn-ghost px-7 py-3 text-base">
              See how it works
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Hit it → your full stake comes back + raffle entries. Miss → it goes
            to your chosen charity, tax-deductible.
          </p>
        </div>

        {/* Stat bar */}
        <div className="border-y border-ink-line bg-ink-soft/60">
          <div className="container-x grid grid-cols-2 gap-6 py-10 sm:grid-cols-3 lg:grid-cols-5">
            <Stat value="$39/mo" label="All-in subscription" />
            <Stat value="20+" label="Premium platforms" />
            <Stat value="100+" label="Charity partners" />
            <Stat value="Squads" label="Compete with friends" />
            <Stat value="~57%" label="Gross margin" />
          </div>
        </div>
      </section>

      {/* WHAT IS STAKED */}
      <Section eyebrow="What is Staked?" title="Content has never been the problem. Following through is.">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              t: "Access",
              d: "One subscription unlocks Peloton, MyFitnessPal, iFIT, Garmin and 15+ more — worth $60–80 in real platform value.",
            },
            {
              t: "Accountability",
              d: "Structured expert-led programs, daily auto-tracked tasks, and a coach in your corner. Real teeth, not streaks for streaks' sake.",
            },
            {
              t: "Stakes",
              d: "Optionally stake your own money. Hit your goal, it all comes back plus raffle entries. Miss, and it funds a cause you chose on Day 1.",
            },
          ].map((c) => (
            <div key={c.t} className="card p-6">
              <h3 className="text-lg font-semibold text-white">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-slate-400">
          Either way, Staked donates to charity every month on your behalf.{" "}
          <span className="text-white">Winning is still giving.</span>
        </p>
      </Section>

      {/* MARKET */}
      <Section
        eyebrow="Market opportunity — $989B+ TAM"
        title="Five categories. One platform. No direct competitor."
        subtitle="Staked operates across content access, commitment mechanics, charity integration, prize incentives, and escrow float income simultaneously."
        className="bg-ink-soft/40"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {markets.map((m) => (
            <div key={m.name} className="card flex flex-col p-5">
              <div className="text-2xl font-bold text-white">{m.size}</div>
              <div className="text-sm font-medium text-stake-400">{m.name}</div>
              <div className="mt-1 text-xs text-slate-500">{m.growth}</div>
              <div className="mt-4 border-t border-ink-line pt-3 text-xs text-slate-400">
                <span className="font-semibold text-slate-300">They miss: </span>
                {m.gap}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROGRAMS */}
      <Section
        eyebrow="Staked Programs"
        title="Built around a real outcome, led by someone who's done it."
        subtitle="Join a cohort, follow your weekly plan, connect your devices, get daily accountability. Hit the program — earn raffle tickets for prizes from the brands that define that world."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
        <div className="mt-8">
          <Link href="/programs" className="btn-ghost">
            View all programs →
          </Link>
        </div>
      </Section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-x">
          <div className="card relative overflow-hidden p-10 text-center sm:p-16">
            <div className="hero-glow absolute inset-0 -z-10 opacity-80" />
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              It changes the math on quitting.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Staked is not a fitness app. Not a learning app. Not a charity
              platform. It&apos;s a commitment platform — where real money,
              experts, prizes, and charity meet the one thing everyone already
              wants: to actually follow through.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Link href="/programs" className="btn-primary px-7 py-3 text-base">
                Start a goal
              </Link>
              <Link href="/dashboard" className="btn-ghost px-7 py-3 text-base">
                Explore the member demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
