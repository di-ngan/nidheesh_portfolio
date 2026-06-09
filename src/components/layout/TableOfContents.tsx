"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Timeline" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
];

export function TableOfContents() {
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => observer.observe(el));

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Desktop: left rail */}
      <nav
        aria-label="Table of contents"
        className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-40 flex-col gap-5"
      >
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={isActive ? "location" : undefined}
              className="group flex items-center gap-3 focus-visible:outline-accent"
            >
              <motion.div
                animate={{
                  width: isActive ? 20 : 8,
                  backgroundColor: isActive ? "var(--accent)" : "var(--border)",
                }}
                transition={{ duration: 0.3 }}
                className="h-0.5 rounded-full"
              />
              <span
                className={cn(
                  "text-xs font-mono uppercase tracking-widest transition-colors",
                  isActive ? "text-accent" : "text-ink-muted opacity-0 group-hover:opacity-100"
                )}
              >
                {s.label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Mobile: progress bar at top */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-0.5 bg-border">
        <motion.div
          className="h-full bg-accent origin-left"
          style={{ scaleX: progress }}
        />
      </div>
    </>
  );
}
