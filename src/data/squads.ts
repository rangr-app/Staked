export type SquadMember = {
  name: string;
  avatar: string; // initials
  progress: number; // 0-100 toward personal goal
  points: number; // squad-track score
  streak: number; // day streak
  you?: boolean;
};

export type Squad = {
  id: string;
  name: string;
  program: string; // program slug
  programTitle: string;
  day: number;
  totalDays: number;
  potPerMember: number;
  members: SquadMember[];
  prizeFirst: string;
  prizeSecond: string;
};

export const squad: Squad = {
  id: "trailblazers",
  name: "The Trailblazers",
  program: "lose-30",
  programTitle: "Lose 30 — Get Fit",
  day: 47,
  totalDays: 120,
  potPerMember: 100,
  prizeFirst: "Yeti Tundra cooler + Garmin GPS bundle",
  prizeSecond: "Yeti Rambler set + kettlebells",
  members: [
    { name: "Maya R.", avatar: "MR", progress: 82, points: 940, streak: 31 },
    { name: "You", avatar: "YOU", progress: 74, points: 880, streak: 23, you: true },
    { name: "Devin K.", avatar: "DK", progress: 69, points: 815, streak: 18 },
    { name: "Priya S.", avatar: "PS", progress: 61, points: 760, streak: 12 },
    { name: "Marcus T.", avatar: "MT", progress: 48, points: 590, streak: 4 },
  ],
};

// Squad pot prize menu from the pitch.
export const squadPrizeMenu = [
  { range: "$250–375 pot", prizes: "Turtlebox GO + Yeti tumblers" },
  { range: "$375–600 pot", prizes: "Turtlebox Max + Yeti Rambler set + kettlebells" },
  { range: "$600–900 pot", prizes: "Yeti Tundra cooler + Garmin GPS + bundle" },
  { range: "$900+ pot", prizes: "Specialized components · experiences · high-end gear" },
];
