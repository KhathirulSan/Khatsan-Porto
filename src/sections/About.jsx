import { Container, SectionTitle } from "../components/UI";
import { GraduationCap, Cpu, Wrench } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="border-b py-16">
      <Container>
        <SectionTitle
          kicker="Tentang"
          title="Sedikit Tentang Saya"
          subtitle="Saya senang membangun antarmuka web yang rapi, cepat, dan mudah digunakan. Fokus saat ini: memperdalam React dan menulis kode yang rapi dengan Tailwind."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border p-6">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              <GraduationCap className="h-4 w-4" /> Pendidikan
            </div>
            <p className="text-sm text-muted-foreground">
              S1 Teknik Informatika — Universitas Pancasila
            </p>
          </div>
          <div className="rounded-2xl border p-6">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              <Cpu className="h-4 w-4" /> Fokus Teknologi
            </div>
            <p className="text-sm text-muted-foreground">
              React, Tailwind CSS, aksesibilitas, komponen UI, automasi kecil dengan Python & Batch.
            </p>
          </div>
          <div className="rounded-2xl border p-6">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              <Wrench className="h-4 w-4" /> Nilai Kerja
            </div>
            <p className="text-sm text-muted-foreground">
              Disiplin, belajar cepat, komunikatif, dan senang berkolaborasi.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
