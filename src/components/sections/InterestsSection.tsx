"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { interests } from "@/data/portfolio";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const rarityStyles: Record<string, { border: string; bg: string; label: string; text: string }> = {
  common: {
    border: "border-border",
    bg: "bg-surface",
    label: "Common",
    text: "text-ink-muted",
  },
  rare: {
    border: "border-accent-2/60",
    bg: "bg-accent-2/5",
    label: "Rare",
    text: "text-accent-2",
  },
  epic: {
    border: "border-accent/60",
    bg: "bg-accent/5",
    label: "Epic",
    text: "text-accent",
  },
  legendary: {
    border: "border-accent-3/80",
    bg: "bg-accent-3/8",
    label: "Legendary",
    text: "text-accent-3",
  },
};

function Badge({ interest, delay }: { interest: (typeof interests)[number]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const style = rarityStyles[interest.rarity];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative rounded-2xl border p-5 flex flex-col items-center text-center gap-3",
        "transition-shadow hover:shadow-md",
        style.border,
        style.bg
      )}
    >
      {/* Locked overlay — fades out on enter */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={inView ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
        className="absolute inset-0 rounded-2xl bg-bg/80 backdrop-blur-sm flex items-center justify-center z-10"
      >
        <Lock size={20} className="text-ink-muted" />
      </motion.div>

      {/* Badge content */}
      <div className="text-4xl">{interest.icon}</div>
      <div>
        <p className={cn("font-mono text-[10px] uppercase tracking-widest mb-1", style.text)}>
          {style.label}
        </p>
        <h3 className="font-display text-base text-ink leading-tight">{interest.label}</h3>
        <p className="text-xs text-ink-muted mt-1">{interest.description}</p>
      </div>
      <div className="flex items-center gap-1.5 mt-1">
        <div className="h-1 w-16 bg-surface-2 rounded-full overflow-hidden">
          <motion.div
            className={cn("h-full rounded-full", interest.rarity === "legendary" ? "bg-accent-3" : interest.rarity === "epic" ? "bg-accent" : interest.rarity === "rare" ? "bg-accent-2" : "bg-border")}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: Math.min(interest.xp / 10000, 1) } : {}}
            transition={{ duration: 1, delay: delay + 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <span className="font-mono text-[10px] text-ink-muted">{interest.xp.toLocaleString()} XP</span>
      </div>
    </motion.div>
  );
}

export function InterestsSection() {
  return (
    <section id="interests" className="py-24 md:py-32 px-6 md:px-16 bg-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="05 —"
          title="Interests"
          subtitle="Hobbies and side quests — scroll to unlock."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {interests.map((interest, i) => (
            <Badge key={interest.id} interest={interest} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
