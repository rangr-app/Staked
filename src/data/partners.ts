export const affinityPartners = [
  {
    type: "Marathons & Runs",
    examples: "Chicago, Boston, NYC Marathon · Spartan · Tough Mudder",
    promoteTo: "Registered runners training for their event",
    prizes: "Race entries · Gear · VIP experiences",
  },
  {
    type: "Cycling Events",
    examples: "Gran Fondo NYC · Dirty Kanza · L'Etape du Tour",
    promoteTo: "Registered cyclists — high overlap with Ride Ready",
    prizes: "Event entries · Kit · Specialized bike",
  },
  {
    type: "Adventure Travel",
    examples: "Backroads · REI Adventures · Mountain Travel Sobek",
    promoteTo: "Trip registrants who need to get fit first",
    prizes: "A Backroads trip for two ($5,000+ value)",
  },
  {
    type: "Ski & Snow Sports",
    examples: "Deer Valley · Vail · Telluride · Heli-ski operators",
    promoteTo: "Season pass holders · resort guests",
    prizes: "Lift packages · Heli-ski day · Gear",
  },
  {
    type: "Triathlon & Endurance",
    examples: "Ironman · XTERRA · Challenge",
    promoteTo: "Race registrants — the most motivated athletes on earth",
    prizes: "Race entries · Transition gear · Training camp",
  },
];

export const equipmentBrands = [
  "Whoop",
  "Peloton",
  "Yeti",
  "Volkl",
  "Specialized",
  "Martin Guitars",
  "Turtlebox",
  "Kettlebell Kings",
  "Garmin",
  "Fender",
];

export const revenueStreams = [
  { name: "Subscription", how: "$39/user/month. Predictable, recurring.", scale: "$39K/mo per 1,000 users" },
  { name: "Commitment Fees", how: "Flat fee per stake ($15–$50). Win or lose.", scale: "Scales with staker rate" },
  { name: "Squad Pot Fees", how: "10% of every Squad Pot.", scale: "Viral — squads self-recruit" },
  { name: "Brand & Equipment Partners", how: "Integration fees from gear brands.", scale: "$2K–$15K/mo per partner" },
  { name: "Affinity Partner Network", how: "Annual fees from events & resorts.", scale: "Scales with partner roster" },
  { name: "Member Benefit Affiliates", how: "8–15% commission on gear purchases.", scale: "Pure margin" },
  { name: "Corporate Wellness", how: "$35/employee/month for team access.", scale: "$35K/mo per 1,000 employees" },
  { name: "Escrow Float Income", how: "Stakes held in T-bills at ~4.5%.", scale: "Grows with stakes held" },
];

export const unitEconomics = {
  revenue: [
    { item: "Subscription revenue", value: 39.0, note: "Guaranteed, every user" },
    { item: "Commitment fees (45% of users · avg $28 / 3 mo)", value: 4.2, note: "Variable" },
    { item: "Affiliate commissions on gear", value: 2.0, note: "Passive" },
  ],
  costs: [
    { item: "Platform licensing", value: -9.0, note: "Partly offset by partner fees" },
    { item: "Program leaders & ambassadors", value: -3.0, note: "Fixed seasonal fees" },
    { item: "Meal plan content", value: -1.0, note: "Mostly offset" },
    { item: "Tech, support & payments", value: -5.0, note: "" },
    { item: "Charity contribution (3% of revenue)", value: -1.5, note: "Win or lose" },
  ],
  arpu: 45.2,
  totalCost: -19.5,
  grossProfit: 25.7,
  grossMargin: "~57%",
};

export const scaleTable = [
  { subs: "1,000", monthly: "$45K", monthlyGp: "$25.7K", annualGp: "$308K", ebitda: "$160K" },
  { subs: "5,000", monthly: "$226K", monthlyGp: "$128K", annualGp: "$1.54M", ebitda: "$860K" },
  { subs: "10,000", monthly: "$452K", monthlyGp: "$257K", annualGp: "$3.08M", ebitda: "$1.9M" },
  { subs: "25,000", monthly: "$1.13M", monthlyGp: "$643K", annualGp: "$7.7M", ebitda: "$5.0M" },
  { subs: "50,000", monthly: "$2.26M", monthlyGp: "$1.29M", annualGp: "$15.4M", ebitda: "$10.1M" },
  { subs: "100,000", monthly: "$4.52M", monthlyGp: "$2.57M", annualGp: "$30.8M", ebitda: "$20M+" },
];

export const markets = [
  { name: "Fitness Apps", size: "$15B+", growth: "8% annual growth", players: "Peloton · iFIT · Nike · ClassPass", gap: "Content without commitment" },
  { name: "Online Learning", size: "$400B+", growth: "15% annual growth", players: "Duolingo · MasterClass · Coursera", gap: "Engagement without accountability" },
  { name: "Corporate Wellness", size: "$60B+", growth: "HR needs ROI", players: "Generic wellness · no outcome", gap: "Participation trophies. Zero proof." },
  { name: "Self-Improvement", size: "$14B+", growth: "US alone", players: "Noom · StickK · BeachBody · Headspace", gap: "Accountability without access or prizes" },
  { name: "Charitable Giving", size: "$500B+", growth: "US giving", players: "GoFundMe · Network for Good", gap: "Donation without motivation or goal" },
];
