"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface RingChartProps {
  value: number;
  max?: number;
  label: string;
  size?: number;
}

export function RingChart({ value, max = 100, label, size = 100 }: RingChartProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const pct = value / max;
  const strokeW = 8;
  const r = (size - strokeW * 2) / 2;
  const circumference = 2 * Math.PI * r;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${label}: ${value}`}
      >
        {/* Background ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeW}
        />
        {/* Foreground ring */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference * (1 - pct) } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          transform={`rotate(-90 ${cx} ${cy})`}
        />
        {/* Value text */}
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--ink)"
          fontSize={size * 0.2}
          fontWeight="700"
          fontFamily="var(--font-fraunces)"
        >
          {value}{max !== 100 ? "" : "%"}
        </text>
      </svg>
      <p className="text-xs font-mono uppercase tracking-widest text-ink-muted text-center">
        {label}
      </p>
    </div>
  );
}
