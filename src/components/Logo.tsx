export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-stake-500 text-ink shadow-glow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          {/* a stylized stake / flag in the ground */}
          <path d="M7 3v18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M7 4h9l-2.2 3L16 10H7"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight text-white">
        STAKED
      </span>
    </span>
  );
}
