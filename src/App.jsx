import React from "react";
import Header from "./components/Header";
import { Container, FloatingToTop } from "./components/UI";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

function useDarkMode() {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    const saved = localStorage.getItem("theme:dark");
    const initial = saved ? saved === "true" : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(initial);
  }, []);
  React.useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("theme:dark", String(dark));
  }, [dark]);
  return [dark, setDark];
}

export default function App() {
  const [dark, setDark] = useDarkMode();
  React.useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
    return () => document.documentElement.classList.remove("scroll-smooth");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header dark={dark} setDark={setDark} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <Container>© {new Date().getFullYear()} Khathirul Ihsan. Dibuat dengan React & Tailwind.</Container>
      </footer>
      <FloatingToTop />
    </div>
  );
}
