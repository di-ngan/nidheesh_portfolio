"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { profile } from "@/data/portfolio";

// Xorshift32 — deterministic, same output on server and client for a fixed seed
function xorshift32(seed: number) {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s = s >>> 0;
    return s / 0xffffffff;
  };
}

function ContributionHeatmap() {
  const weeks = 20;
  const days = 7;
  const rand = xorshift32(0xdeadbeef);
  const cells = Array.from({ length: weeks * days }, () => ({
    level: rand() > 0.4 ? Math.floor(rand() * 4) + 1 : 0,
  }));

  const colors = [
    "bg-border",
    "bg-accent/20",
    "bg-accent/45",
    "bg-accent/70",
    "bg-accent",
  ];

  return (
    <div className="flex gap-1 flex-wrap w-fit" role="img" aria-label="Contribution heatmap">
      {Array.from({ length: weeks }).map((_, w) => (
        <div key={w} className="flex flex-col gap-1">
          {Array.from({ length: days }).map((_, d) => {
            const cell = cells[w * days + d];
            return (
              <div
                key={d}
                className={`w-3 h-3 rounded-sm ${colors[cell.level]}`}
                title={`Level ${cell.level}`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-16 bg-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeader number="01 —" title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div ref={ref}>
            {profile.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-ink-muted leading-relaxed mb-5 last:mb-0"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Pull quote */}
            <RevealOnScroll delay={0.4}>
              <blockquote className="my-8 pl-5 border-l-2 border-accent">
                <p className="font-display text-xl md:text-2xl text-ink leading-snug italic">
                  &ldquo;{profile.pullQuote}&rdquo;
                </p>
              </blockquote>
            </RevealOnScroll>
          </div>

          {/* Right column: stats + heatmap */}
          <div>
            <RevealOnScroll delay={0.2}>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  { label: "Years shipping", value: "2+" },
                  { label: "AI/ML projects", value: "6+" },
                  // { label: "Open source repos", value: "8" },
                  // { label: "Countries worked with", value: "5+" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-bg rounded-xl p-4 border border-border"
                  >
                    <p className="font-display text-3xl font-bold text-ink mb-0.5">
                      {stat.value}
                    </p>
                    <p className="text-xs text-ink-muted font-mono uppercase tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.35}>
              <div className="bg-bg rounded-xl p-5 border border-border">
                <p className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-4">
                  Still shipping — contribution activity
                </p>
                <ContributionHeatmap />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
