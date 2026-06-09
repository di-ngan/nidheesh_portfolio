"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { RadarChart } from "@/components/charts/RadarChart";
import { RingChart } from "@/components/charts/RingChart";
import { skills, radarCategories, headlineStats } from "@/data/portfolio";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-sm text-ink font-mono">{name}</span>
        <span className="text-xs text-ink-muted font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-accent rounded-full origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : {}}
          transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-16 bg-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="03 —"
          title="Skills"
          subtitle="Three years deep in AI, backend, and infrastructure. Here's where I spend my time."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Skill groups */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            {skills.map((group, gi) => (
              <RevealOnScroll key={group.group} delay={gi * 0.08}>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
                    {group.group}
                  </h3>
                  {group.items.map((item, i) => (
                    <SkillBar
                      key={item.name}
                      name={item.name}
                      level={item.level}
                      delay={gi * 0.06 + i * 0.06}
                    />
                  ))}
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Right: Radar + ring charts */}
          <div className="flex flex-col items-center gap-10">
            <RevealOnScroll>
              <div className="bg-bg rounded-2xl border border-border p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-4 text-center">
                  Domain proficiency
                </p>
                <RadarChart data={radarCategories} size={220} />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.15}>
              <div className="bg-bg rounded-2xl border border-border p-6 w-full">
                <p className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-5 text-center">
                  At a glance
                </p>
                <div className="flex justify-around gap-4">
                  {headlineStats.map((s) => (
                    <RingChart
                      key={s.label}
                      value={s.value}
                      max={s.max}
                      label={s.label}
                      size={90}
                    />
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
