import { Container, SectionTitle, Pill } from "../components/UI";
import { SKILLS } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="border-b py-16">
      <Container>
        <SectionTitle kicker="Keahlian" title="Teknologi & Tools" />
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((s) => <Pill key={s}>{s}</Pill>)}
        </div>
      </Container>
    </section>
  );
}
