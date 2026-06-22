# Staked

**Set the goal. Put money on it. Hit it — or give to a cause you believe in.**

A clickable frontend demo of **Staked**, the expert-led commitment platform. One
flat subscription unlocks 20+ premium fitness and learning platforms, expert-led
programs, and a daily accountability system with real teeth. Optionally stake
your own money: hit your goal and it all comes back plus raffle entries; miss and
it funds the charity you chose on Day 1.

> This is a **frontend-only demo with mocked data**. No real payments, escrow,
> charity transactions, or device integrations occur.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
```

## What's in here

| Route | What it shows |
| --- | --- |
| `/` | Marketing landing — hero, the $989B market, program preview, the pitch |
| `/programs` | All programs ranked by probable popularity |
| `/programs/[slug]` | Program detail + the interactive **Stake Builder** |
| `/how-it-works` | Subscription, the stake/escrow table, win vs. miss outcomes |
| `/squads` | Live, re-sorting **squad leaderboard** + prize menu |
| `/dashboard` | Member demo — daily accountability, goal progress, connected platforms |
| `/business` | Eight revenue streams, unit economics, scale table, partner network |

### Interactive pieces

- **Stake Builder** (`src/components/StakeBuilder.tsx`) — pick a stake amount,
  choose a charity, review, lock in, then simulate hitting or missing your goal
  on Day 120 (including the win-choice: cash back / prize upgrade / donate).
- **Squad Leaderboard** (`src/components/SquadLeaderboard.tsx`) — "Log today"
  bumps your score and re-sorts the leaderboard live.
- **Dashboard** (`src/components/Dashboard.tsx`) — check off auto-tracked daily
  tasks and watch your accountability progress update.

## Project structure

```
src/
  app/              # App Router pages
  components/        # UI + interactive client components
  data/              # Mocked data (programs, staking, charities, squads, ...)
```

All product copy, programs, pricing, prizes, and financials are modeled in
`src/data/` so they can be edited in one place.
