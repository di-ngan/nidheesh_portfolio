"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface RadarPoint {
  subject: string;
  value: number;
}

interface RadarChartProps {
  data: RadarPoint[];
  size?: number;
}

export function RadarChart({ data, size = 240 }: RadarChartProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const cx = size / 2;
  const cy = size / 2;
  const r = (size / 2) * 0.72;
  const levels = 4;
  const angleStep = (2 * Math.PI) / data.length;
  const startAngle = -Math.PI / 2;

  function polar(angle: number, radius: number) {
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  }

  const gridPoints = Array.from({ length: levels }, (_, i) => {
    const lr = (r * (i + 1)) / levels;
    return data
      .map((_, j) => polar(startAngle + j * angleStep, lr))
      .map((p) => `${p.x},${p.y}`)
      .join(" ");
  });

  const axisPoints = data.map((_, i) => polar(startAngle + i * angleStep, r));

  const dataPath = data
    .map((d, i) => {
      const angle = startAngle + i * angleStep;
      const p = polar(angle, (r * d.value) / 100);
      return `${i === 0 ? "M" : "L"}${p.x},${p.y}`;
    })
    .join(" ") + " Z";

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Skill radar chart"
    >
      {/* Grid rings */}
      {gridPoints.map((pts, i) => (
        <polygon
          key={i}
          points={pts}
          fill="none"
          stroke="var(--border)"
          strokeWidth={1}
          opacity={0.6}
        />
      ))}

      {/* Axes */}
      {axisPoints.map((p, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={p.x}
          y2={p.y}
          stroke="var(--border)"
          strokeWidth={1}
          opacity={0.5}
        />
      ))}

      {/* Data polygon — animated */}
      <motion.path
        d={dataPath}
        fill="var(--accent)"
        fillOpacity={0.18}
        stroke="var(--accent)"
        strokeWidth={2}
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Data points */}
      {data.map((d, i) => {
        const angle = startAngle + i * angleStep;
        const p = polar(angle, (r * d.value) / 100);
        return (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={3.5}
            fill="var(--accent)"
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.9 + i * 0.06 }}
          />
        );
      })}

      {/* Labels */}
      {data.map((d, i) => {
        const angle = startAngle + i * angleStep;
        const labelR = r + 22;
        const p = polar(angle, labelR);
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--ink-muted)"
            fontSize={9}
            fontFamily="var(--font-geist-mono)"
            letterSpacing="0.05em"
          >
            {d.subject.toUpperCase()}
          </text>
        );
      })}
    </svg>
  );
}
