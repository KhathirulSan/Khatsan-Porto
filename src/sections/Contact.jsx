import { Container, SectionTitle } from "../components/UI";
import { Mail, Phone, MapPin, ExternalLink, Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="py-16">
      <Container>
        <SectionTitle
          kicker="Kontak"
          title="Mari Bekerja Sama"
          subtitle="Tertarik untuk berdiskusi atau merekrut saya? Silakan hubungi via email atau sosial di bawah ini."
        />
        <div className="mx-auto grid max-w-2xl gap-4">
          <a href={PROFILE.email} className="group flex items-center justify-between rounded-2xl border p-5 hover:bg-muted">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Email</p>
                <p className="text-sm text-muted-foreground">paturihsan0@gmail.com</p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </a>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border p-5">
              <div className="grid h-10 w-10 place-items-center rounded-xl border">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Telepon</p>
                <p className="text-sm text-muted-foreground">{PROFILE.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border p-5">
              <div className="grid h-10 w-10 place-items-center rounded-xl border">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Lokasi</p>
                <p className="text-sm text-muted-foreground">{PROFILE.location}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href={PROFILE.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-muted">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href={PROFILE.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-muted">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
