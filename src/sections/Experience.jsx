import { Container, SectionTitle } from "../components/UI";
import { EXPERIENCES, CERTS } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="border-b py-16">
      <Container>
        <SectionTitle kicker="Pengalaman" title="Pengalaman & Sertifikasi" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {EXPERIENCES.map((e) => (
              <div key={e.role} className="rounded-2xl border p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold">{e.role}</h3>
                  <span className="text-xs text-muted-foreground">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{e.org}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {e.points.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {CERTS.map((c) => (
              <div key={c.name} className="flex items-center justify-between rounded-2xl border p-5">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.by}</p>
                </div>
                <span className="text-xs text-muted-foreground">{c.year}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
