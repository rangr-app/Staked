export type StakeTier = {
  stake: number;
  commitmentFee: number;
  intoEscrow: number;
  tickets: number;
  draws: string;
};

// Mirrors the "THE STAKE" table from the Staked pitch.
export const stakeTiers: StakeTier[] = [
  {
    stake: 100,
    commitmentFee: 15,
    intoEscrow: 100,
    tickets: 1,
    draws: "Monthly prize draws",
  },
  {
    stake: 200,
    commitmentFee: 25,
    intoEscrow: 200,
    tickets: 2,
    draws: "Monthly + Seasonal draws",
  },
  {
    stake: 300,
    commitmentFee: 35,
    intoEscrow: 300,
    tickets: 3,
    draws: "Monthly + Seasonal + Priority entries",
  },
  {
    stake: 500,
    commitmentFee: 50,
    intoEscrow: 500,
    tickets: 5,
    draws: "ALL draws including Annual Mega Draw",
  },
];

export type WinChoice = "cash" | "prize" | "donate";

export const winChoices: {
  id: WinChoice;
  title: string;
  detail: string;
  ticketMultiplier: number;
  highlight?: boolean;
}[] = [
  {
    id: "cash",
    title: "Cash Back + Tickets",
    detail: "Keep all your money. Stay in all active draws.",
    ticketMultiplier: 1,
  },
  {
    id: "prize",
    title: "Prize Upgrade + Tickets",
    detail: "Convert your stake into 20–25% more in brand merchandise.",
    ticketMultiplier: 1,
  },
  {
    id: "donate",
    title: "Donate + Double Tickets",
    detail: "Give to charity (tax deductible). Earn 2× raffle tickets.",
    ticketMultiplier: 2,
    highlight: true,
  },
];

// Interpolate a commitment fee for arbitrary stake amounts (mock pricing curve).
export function commitmentFeeFor(stake: number): number {
  if (stake <= 100) return 15;
  if (stake >= 500) return 50;
  // Linear-ish blend between tiers, rounded to nearest $5.
  const fee = 15 + ((stake - 100) / (500 - 100)) * (50 - 15);
  return Math.round(fee / 5) * 5;
}

export const ticketsFor = (stake: number) => Math.max(1, Math.floor(stake / 100));
