// src/components/Header.jsx
import { Download, Moon, Sun } from "lucide-react";
import { Container } from "./UI";
import { PROFILE } from "../data/content";

const NavLink = ({ href, children }) => (
  <a
    href={href}
    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-foreground"
  >
    {children}
  </a>
);

export default function Header({ dark, setDark }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <div className="grid h-8 w-8 place-items-center rounded-xl border">
              <span className="text-sm">KI</span>
            </div>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </a>
          <nav className="hidden items-center gap-1 sm:flex">
            <NavLink href="#about">Tentang</NavLink>
            <NavLink href="#skills">Keahlian</NavLink>
            <NavLink href="#projects">Proyek</NavLink>
            <NavLink href="#experience">Pengalaman</NavLink>
            <NavLink href="#contact">Kontak</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cv}
              className="hidden items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium sm:flex hover:bg-muted"
            >
              <Download className="h-4 w-4" /> CV
            </a>
            <button
              onClick={() => setDark((d) => !d)}
              className="grid h-10 w-10 place-items-center rounded-xl border hover:bg-muted"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
