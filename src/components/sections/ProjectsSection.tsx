"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { projects } from "@/data/portfolio";
import { ExternalLink, GitBranch, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);

  const accentColors = [
    "border-accent",
    "border-accent-2",
    "border-accent-3",
    "border-accent",
    "border-accent-2",
  ];

  return (
    <div
      className={cn(
        "flex-shrink-0 w-[min(80vw,380px)] snap-center",
        "bg-surface rounded-2xl border border-border overflow-hidden",
        "flex flex-col transition-shadow hover:shadow-[0_12px_48px_-12px_rgba(184,92,56,0.2)]"
      )}
    >
      {/* Card accent top bar */}
      <div className={cn("h-1 w-full", accentColors[index % accentColors.length])} />

      {/* Thumbnail */}
      <div className="h-44 bg-surface-2 relative overflow-hidden">
        {project.thumbnail && !imgError ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-6xl text-border select-none">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-xl text-ink leading-tight">{project.title}</h3>
          <span className="font-mono text-xs text-ink-muted mt-1 flex-shrink-0">{project.year}</span>
        </div>
        <p className="text-xs font-mono text-accent mb-3 uppercase tracking-wide">{project.role}</p>
        <p className="text-sm text-ink-muted leading-relaxed mb-4 flex-1">{project.summary}</p>

        {/* Metrics */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="px-2 py-0.5 bg-bg border border-border rounded text-xs font-mono text-ink-muted"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 bg-accent/10 rounded text-xs font-mono text-accent"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-ink-muted hover:text-accent transition-colors"
            >
              <ExternalLink size={12} /> Live
            </a>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-ink-muted hover:text-accent transition-colors"
            >
              <GitBranch size={12} /> Repo
            </a>
          )}
          {project.links.caseStudy && (
            <a
              href={project.links.caseStudy}
              className="flex items-center gap-1 text-xs text-ink-muted hover:text-accent transition-colors"
            >
              <ArrowRight size={12} /> Case Study
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let gsap: typeof import("gsap").default;
    let ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;

    async function initGSAP() {
      const gsapModule = await import("gsap");
      const stModule = await import("gsap/ScrollTrigger");
      gsap = gsapModule.default;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      // Sync with Lenis
      const lenis = (window as unknown as Record<string, unknown>).lenis as {
        on: (event: string, cb: (e: { actualScroll: number }) => void) => void;
      } | undefined;
      if (lenis) {
        lenis.on("scroll", () => ScrollTrigger.update());
      }

      const cards = track.querySelectorAll(".project-card");
      const totalWidth = track.scrollWidth - wrapper.offsetWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${totalWidth + window.innerHeight * 0.5}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Individual card entrance
      cards.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          scrollTrigger: {
            trigger: wrapper,
            start: `top+=${i * 200} top`,
            toggleActions: "play none none none",
          },
        });
      });
    }

    initGSAP();
    return () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    };
  }, [reduced]);

  return (
    <section id="projects" className="py-24 md:py-32 bg-bg">
      {/* Section header — outside the pinned area */}
      <div className="px-6 md:px-16 max-w-6xl mx-auto mb-16">
        <SectionHeader
          number="02 —"
          title="Work"
          subtitle="A selection of projects I've shipped — from inference platforms to developer tooling."
        />
      </div>

      {/* Pinned horizontal scroll */}
      {reduced ? (
        /* Mobile / reduced motion: plain vertical stack */
        <div className="px-6 md:px-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <RevealOnScroll key={p.id} delay={i * 0.08}>
              <ProjectCard project={p} index={i} />
            </RevealOnScroll>
          ))}
        </div>
      ) : (
        <div ref={wrapperRef} className="relative h-screen flex items-center">
          <div
            ref={trackRef}
            className="flex gap-6 px-[max(4vw,32px)] will-change-transform"
            style={{ paddingRight: "max(4vw,32px)" }}
          >
            {projects.map((p, i) => (
              <div key={p.id} className="project-card">
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
