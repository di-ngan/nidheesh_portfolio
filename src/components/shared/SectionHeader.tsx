import { RevealOnScroll } from "./RevealOnScroll";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({ number, title, subtitle, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-16", className)}>
      <RevealOnScroll>
        <div className="flex items-baseline gap-4 mb-3">
          <span className="font-mono text-sm text-ink-muted tracking-widest uppercase">
            {number}
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
      </RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-ink leading-tight">
          {title}
        </h2>
      </RevealOnScroll>
      {subtitle && (
        <RevealOnScroll delay={0.2}>
          <p className="mt-4 text-lg text-ink-muted max-w-xl">{subtitle}</p>
        </RevealOnScroll>
      )}
    </div>
  );
}
