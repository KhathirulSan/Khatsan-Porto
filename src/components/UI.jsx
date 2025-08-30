// src/components/UI.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

export const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

export const SectionTitle = ({ kicker, title, subtitle }) => (
  <div className="mb-10 text-center">
    {kicker && (
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
        {kicker}
      </p>
    )}
    <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
    {subtitle && (
      <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
        {subtitle}
      </p>
    )}
  </div>
);

export const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium text-foreground/80">
    {children}
  </span>
);

export const ProjectCard = ({ p }) => (
  <motion.a
    whileHover={{ y: -4 }}
    href={p.link !== "#" ? p.link : undefined}
    target={p.link && p.link !== "#" ? "_blank" : undefined}
    rel="noreferrer"
    className="group block overflow-hidden rounded-2xl border bg-card shadow-sm"
  >
    <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
      <img
        src={p.image}
        alt={p.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="space-y-2 p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <span className="text-muted-foreground">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{p.desc}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {p.stack.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-4 text-sm">
        {p.repo !== "#" && (
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
          >
            <Github className="h-4 w-4" /> Repo
          </a>
        )}
        {p.link !== "#" && (
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" /> Live
          </a>
        )}
      </div>
    </div>
  </motion.a>
);

export const FloatingToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-50 rounded-full border bg-background p-3 shadow-lg transition-opacity ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <ArrowUpRight className="h-5 w-5 rotate-[-90deg]" />
    </button>
  );
};
