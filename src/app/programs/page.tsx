import { Section } from "@/components/ui";
import { ProgramCard } from "@/components/ProgramCard";
import { programs } from "@/data/programs";

export const metadata = {
  title: "Programs — Staked",
};

export default function ProgramsPage() {
  return (
    <Section
      eyebrow="Staked Programs"
      title="Pick a goal. Get a plan, a coach, and real accountability."
      subtitle="Ranked by probable popularity. Each program is event- or outcome-driven, with prizes from the brands that define that world. Tap any program to set your stake."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {programs.map((p) => (
          <ProgramCard key={p.slug} program={p} />
        ))}
      </div>
    </Section>
  );
}
