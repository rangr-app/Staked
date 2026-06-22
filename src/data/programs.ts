export type Program = {
  slug: string;
  rank: number;
  title: string;
  tagline: string;
  leader: string;
  cadence: string;
  duration: string;
  category: "Fitness" | "Endurance" | "Seasonal" | "Learning";
  blurb: string;
  prizes: string[];
  metrics: { label: string; value: string }[];
  popularity: number; // 0-100, drives the "probable popularity" bar
  accent: string; // tailwind gradient classes
};

export const programs: Program[] = [
  {
    slug: "lose-30",
    rank: 1,
    title: "Lose 30 — Get Fit",
    tagline: "The most universal goal on the platform.",
    leader: "Elite trainer + nutritionist team",
    cadence: "Rolling",
    duration: "90–120 days",
    category: "Fitness",
    blurb:
      "Smarter eating, daily movement, Peloton workouts and steps — all auto-tracked. Weight and heart rate sync automatically. Lose 30 pounds. Actually.",
    prizes: ["Yeti Tundra cooler", "Turtlebox Max", "Whoop 4.0", "Kettlebell set"],
    metrics: [
      { label: "Avg. stake", value: "$220" },
      { label: "Completion", value: "71%" },
      { label: "Active cohorts", value: "38" },
    ],
    popularity: 100,
    accent: "from-stake-500/30 to-stake-700/10",
  },
  {
    slug: "ride-ready",
    rank: 2,
    title: "Ride Ready",
    tagline: "Highest average stakes on the platform.",
    leader: "Expert road bike coaches",
    cadence: "Rolling",
    duration: "16 weeks",
    category: "Endurance",
    blurb:
      "Training for Italy, Patagonia, a century ride or a triathlon. Matched with a coach around your event date. Event-driven urgency creates the highest average stakes on the platform.",
    prizes: ["Specialized gravel bike", "100K United miles", "Garmin GPS"],
    metrics: [
      { label: "Avg. stake", value: "$340" },
      { label: "Completion", value: "78%" },
      { label: "Active cohorts", value: "21" },
    ],
    popularity: 82,
    accent: "from-sky-500/30 to-sky-700/10",
  },
  {
    slug: "ski-ready",
    rank: 3,
    title: "Ski Ready",
    tagline: "Highest-value demographic on the platform.",
    leader: "Tommy Moe — Olympic Gold Medalist",
    cadence: "Aug – Dec",
    duration: "20 weeks",
    category: "Seasonal",
    blurb:
      "Peloton rides, strength, flexibility and endurance — auto-tracked. Daily coaching from Tommy. Go from wherever you are to 110% ski-ready.",
    prizes: ["Volkl Mantra skis", "United Airlines miles", "Yeti bundle"],
    metrics: [
      { label: "Avg. stake", value: "$310" },
      { label: "Completion", value: "74%" },
      { label: "Active cohorts", value: "12" },
    ],
    popularity: 68,
    accent: "from-indigo-500/30 to-indigo-700/10",
  },
  {
    slug: "guitar-in-90",
    rank: 4,
    title: "Guitar in 90",
    tagline: "Where Staked stops being a fitness app.",
    leader: "Touring professional guitarist",
    cadence: "Rolling",
    duration: "90 days",
    category: "Learning",
    blurb:
      "The sleeper. Opens Staked to a completely non-fitness audience and points toward the $400B learning market. Guitar leads to Piano in 90, Spanish in 90, Coding in 90.",
    prizes: ["Martin guitar", "Studio recording session", "Fender amp"],
    metrics: [
      { label: "Avg. stake", value: "$180" },
      { label: "Completion", value: "65%" },
      { label: "Active cohorts", value: "9" },
    ],
    popularity: 54,
    accent: "from-gold-400/30 to-gold-500/10",
  },
];

export const getProgram = (slug: string) =>
  programs.find((p) => p.slug === slug);
