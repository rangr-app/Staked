export type Task = {
  id: string;
  label: string;
  detail: string;
  done: boolean;
  source: string; // which connected platform auto-tracks it
};

export type ConnectedDevice = {
  name: string;
  status: "synced" | "syncing" | "disconnected";
  metric: string;
};

export const memberEnrollment = {
  program: "lose-30",
  programTitle: "Lose 30 — Get Fit",
  day: 47,
  totalDays: 120,
  goalLabel: "Lose 30 lbs",
  goalProgress: 74, // %
  startWeight: 214,
  currentWeight: 192,
  targetWeight: 184,
  stake: 300,
  charityId: "st-jude",
  streak: 23,
  raffleTickets: 3,
};

export const todaysTasks: Task[] = [
  {
    id: "workout",
    label: "30-min Peloton ride",
    detail: "Power Zone Endurance — auto-logged",
    done: true,
    source: "Peloton",
  },
  {
    id: "steps",
    label: "Hit 8,000 steps",
    detail: "6,420 / 8,000 so far today",
    done: false,
    source: "Garmin Connect",
  },
  {
    id: "nutrition",
    label: "Log all meals",
    detail: "Synced from your meal plan",
    done: true,
    source: "MyFitnessPal",
  },
  {
    id: "weigh-in",
    label: "Morning weigh-in",
    detail: "Smart scale syncs automatically",
    done: true,
    source: "Garmin Index",
  },
  {
    id: "checkin",
    label: "Daily coach check-in",
    detail: "How are you feeling today?",
    done: false,
    source: "Staked",
  },
];

export const connectedDevices: ConnectedDevice[] = [
  { name: "Peloton Digital", status: "synced", metric: "Last ride 2h ago" },
  { name: "Garmin Connect", status: "synced", metric: "6,420 steps today" },
  { name: "MyFitnessPal Premium", status: "synced", metric: "1,540 / 1,900 kcal" },
  { name: "Whoop 4.0", status: "syncing", metric: "Recovery 68%" },
  { name: "iFIT", status: "disconnected", metric: "Tap to connect" },
];

// Included platforms (the "$60-80 in real value" claim).
export const includedPlatforms = [
  "Peloton Digital",
  "MyFitnessPal Premium",
  "iFIT",
  "Garmin Connect",
  "Whoop",
  "Strava",
  "ClassPass",
  "Calm",
  "MasterClass",
  "Babbel",
];
