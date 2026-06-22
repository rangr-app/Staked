import { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="container-x">
        {(eyebrow || title || subtitle) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && (
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function ProgressBar({
  value,
  className = "",
  tone = "stake",
}: {
  value: number;
  className?: string;
  tone?: "stake" | "gold" | "slate";
}) {
  const tones = {
    stake: "bg-stake-500",
    gold: "bg-gold-400",
    slate: "bg-slate-400",
  };
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-ink-line ${className}`}>
      <div
        className={`h-full rounded-full ${tones[tone]} transition-all duration-700`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function Badge({
  children,
  tone = "stake",
}: {
  children: ReactNode;
  tone?: "stake" | "gold" | "slate";
}) {
  const tones = {
    stake: "bg-stake-500/15 text-stake-300 border-stake-500/30",
    gold: "bg-gold-400/15 text-gold-400 border-gold-400/30",
    slate: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="stat-num">{value}</div>
      <div className="mt-1 text-sm text-slate-400">{label}</div>
    </div>
  );
}
