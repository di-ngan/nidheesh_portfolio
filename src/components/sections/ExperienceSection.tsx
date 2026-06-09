"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { experience } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function formatDate(dateStr: string | null) {
  if (!dateStr) return "Present";
  const [y, m] = dateStr.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[parseInt(m) - 1]} ${y}`;
}

function TimelineEntry({
  exp,
  index,
  isLast,
}: {
  exp: (typeof experience)[number];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative flex gap-8">
      {/* Left: dot + vertical line */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1">
        <motion.div
          className="w-3 h-3 rounded-full border-2 border-accent bg-bg z-10"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        />
        {!isLast && (
          <div className="w-px flex-1 bg-border mt-2" />
        )}
      </div>

      {/* Right: content */}
      <motion.div
        className="pb-14"
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.05 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
          <h3 className="font-display text-xl text-ink">{exp.role}</h3>
          <span className="text-ink-muted text-sm">@</span>
          <span className="font-mono text-sm text-accent">{exp.org}</span>
        </div>
        <p className="font-mono text-xs text-ink-muted mb-4 uppercase tracking-widest">
          {formatDate(exp.start)} — {formatDate(exp.end)}
        </p>
        <ul className="space-y-2">
          {exp.highlights.map((h, i) => (
            <li key={i} className="flex gap-2 text-sm text-ink-muted leading-relaxed">
              <span className="text-accent mt-1.5 flex-shrink-0">›</span>
              {h}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-16 bg-bg">
      <div className="max-w-4xl mx-auto">
        <SectionHeader number="04 —" title="Timeline" />

        <div ref={sectionRef} className="relative">
          {/* Scroll-linked progress line */}
          <div className="absolute left-[5px] top-2 bottom-0 w-px bg-border" />
          <motion.div
            className="absolute left-[5px] top-2 w-px bg-accent origin-top"
            style={{ height: lineHeight }}
          />

          <div className="pl-0">
            {experience.map((exp, i) => (
              <TimelineEntry
                key={exp.id}
                exp={exp}
                index={i}
                isLast={i === experience.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Education / certs placeholder */}
        <RevealOnScroll delay={0.2}>
          <div
            className={cn(
              "mt-8 p-6 rounded-2xl border border-border bg-surface",
              "flex items-center gap-4"
            )}
          >
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
              🎓
            </div>
            <div>
              <p className="font-display text-base text-ink">
                B.Sc, Artificial Intelligence &amp; Machine Learning {/* TODO: Major */}
              </p>
              <p className="text-sm text-ink-muted font-mono">
                Bharathiar University — 2020-2023 {/* TODO */}
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
