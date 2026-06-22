export type Charity = {
  id: string;
  name: string;
  cause: string;
  // dollars-per-impact, used to render "your $X provided Y ..." copy
  impactUnit: string;
  dollarsPerUnit: number;
};

export const charities: Charity[] = [
  {
    id: "st-jude",
    name: "St. Jude Children's Research Hospital",
    cause: "Childhood cancer care & research",
    impactUnit: "meals to children",
    dollarsPerUnit: 1.34,
  },
  {
    id: "feeding-america",
    name: "Feeding America",
    cause: "Hunger relief",
    impactUnit: "meals",
    dollarsPerUnit: 0.1,
  },
  {
    id: "charity-water",
    name: "charity: water",
    cause: "Clean water access",
    impactUnit: "days of clean water",
    dollarsPerUnit: 0.4,
  },
  {
    id: "world-wildlife",
    name: "World Wildlife Fund",
    cause: "Conservation",
    impactUnit: "acres protected",
    dollarsPerUnit: 2.5,
  },
  {
    id: "first-descents",
    name: "First Descents",
    cause: "Outdoor adventure for young adults with cancer",
    impactUnit: "hours of programming",
    dollarsPerUnit: 5,
  },
];

export const getCharity = (id: string) => charities.find((c) => c.id === id);

export function impactSentence(charityId: string, dollars: number): string {
  const c = getCharity(charityId);
  if (!c) return `Your $${dollars} made a real difference.`;
  const units = Math.round(dollars / c.dollarsPerUnit);
  return `Your $${dollars} provided ${units.toLocaleString()} ${c.impactUnit} via ${c.name}.`;
}
