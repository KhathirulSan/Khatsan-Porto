import { Container, SectionTitle, ProjectCard } from "../components/UI";
import { PROJECTS } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="border-b py-16">
      <Container>
        <SectionTitle
          kicker="Proyek"
          title="Beberapa Pekerjaan Saya"
          subtitle="Ini contoh proyek latihan dan eksperimen. Klik kartu untuk melihat lebih lanjut."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => <ProjectCard p={p} key={p.title} />)}
        </div>
      </Container>
    </section>
  );
}
