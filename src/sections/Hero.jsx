import { Rocket, Code2, Github, Linkedin, Download } from "lucide-react";
import { Container } from "../components/UI";
import { PROFILE } from "../data/content";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative border-b py-16 sm:py-20 md:py-24">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <Rocket className="h-3.5 w-3.5" /> Terbuka untuk peluang
              </div>
              <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">{PROFILE.role}</p>
              <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
                {PROFILE.bio}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#projects" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
                  Lihat Proyek
                </a>
                <a href={PROFILE.cv} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-muted">
                  <Download className="h-4 w-4" /> Unduh CV
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                <a href={PROFILE.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a href={PROFILE.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-transparent to-transparent p-4"
            >
              <div className="grid h-full place-items-center rounded-2xl bg-muted">
                <div className="text-center">
                  <div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-2xl border">
                    <Code2 className="h-10 w-10" />
                  </div>
                  <p className="text-sm text-muted-foreground">Tambahkan foto profil Anda di sini</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
