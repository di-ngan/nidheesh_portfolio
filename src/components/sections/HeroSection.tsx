"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ProfileCard } from "@/components/shared/ProfileCard";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { profile } from "@/data/portfolio";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-16"
    >
      {/* Background radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(184,92,56,0.08), transparent 70%)",
        }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24 pb-16"
      >
        {/* Headline column */}
        <motion.div style={{ y: headlineY }}>
          <RevealOnScroll>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted mb-6 block">
              AI · Backend · Full-Stack
            </span>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <h1 className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-[1.02] text-ink mb-6">
              {profile.name.split(" ").map((w, i) => (
                <span key={i} className={i === 1 ? "text-accent" : ""}>
                  {w}
                  {i < profile.name.split(" ").length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
          </RevealOnScroll>

          <RevealOnScroll delay={0.16}>
            <p className="text-lg md:text-xl text-ink-muted max-w-md leading-relaxed mb-8">
              {profile.tagline}
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.24}>
            <div className="flex items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-mono text-sm uppercase tracking-widest hover:bg-accent/90 transition-colors"
              >
                View Work
              </a>
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-ink-muted font-mono text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
              >
                Say Hi
              </a>
            </div>
          </RevealOnScroll>
        </motion.div>

        {/* ProfileCard column */}
        <motion.div
          style={{ y: cardY, scale: cardScale }}
          className="flex justify-center lg:justify-end"
        >
          <RevealOnScroll delay={0.3}>
            <ProfileCard className="w-72" />
          </RevealOnScroll>
        </motion.div>
      </motion.div>

      {/* Theme toggle (top-right for hero) */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-muted"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
