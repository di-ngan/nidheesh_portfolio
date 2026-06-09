"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, AnimatePresence } from "motion/react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (v) => setVisible(v > 80));
  }, [scrollY]);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const navLabel: Record<string, string> = {
    hero: "Intro",
    about: "About",
    projects: "Work",
    skills: "Skills",
    experience: "Timeline",
    interests: "Interests",
    contact: "Contact",
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          key="navbar"
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "fixed top-0 left-0 right-0 z-50",
            "bg-bg/90 backdrop-blur-md border-b border-border",
            "px-6 md:px-12 h-14 flex items-center justify-between"
          )}
        >
          <span className="font-display text-sm font-bold text-ink">
            {profile.name.split(" ")[0]}
          </span>

          <span className="text-xs font-mono text-ink-muted uppercase tracking-widest">
            {navLabel[activeSection] ?? ""}
          </span>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#contact"
              className={cn(
                "hidden md:inline-flex items-center gap-1.5",
                "text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full",
                "border border-accent text-accent hover:bg-accent hover:text-white transition-colors"
              )}
            >
              Contact
            </a>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
