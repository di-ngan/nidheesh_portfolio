"use client";

import { useRef, useState } from "react";
import { GitBranch, Link, Mail, FileText, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/portfolio";
import Image from "next/image";

interface ProfileCardProps {
  compact?: boolean;
  className?: string;
}

function Avatar({ size, rounded }: { size: number; rounded: string }) {
  const [error, setError] = useState(false);
  return (
    <div
      className={cn("relative overflow-hidden flex-shrink-0", rounded)}
      style={{ width: size, height: size }}
    >
      {error ? (
        <div
          className="w-full h-full bg-surface-2 flex items-center justify-center font-display font-bold text-ink-muted border border-border"
          style={{ fontSize: size * 0.38 }}
        >
          {profile.name[0]}
        </div>
      ) : (
        <Image
          src={profile.avatar}
          alt={profile.name}
          fill
          className="object-cover"
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}

export function ProfileCard({ compact = false, className }: ProfileCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    setRotate({ x, y });
  }

  const links = [
    { href: profile.links.github, icon: GitBranch, label: "GitHub" },
    { href: profile.links.linkedin, icon: Link, label: "LinkedIn" },
    { href: `mailto:${profile.links.email}`, icon: Mail, label: "Email" },
    { href: profile.resume, icon: FileText, label: "Resume" },
  ];

  if (compact) {
    return (
      <div className={cn("flex items-center gap-4", className)}>
        <Avatar size={48} rounded="rounded-full" />
        <div>
          <p className="font-display text-sm font-bold text-ink">{profile.name}</p>
          <p className="text-xs text-ink-muted">{profile.roles[0]}</p>
        </div>
        <div className="flex gap-2 ml-auto">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-ink-muted hover:text-accent transition-colors"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: rotate.x === 0 ? "transform 0.6s ease" : "transform 0.1s linear",
      }}
      className={cn(
        "relative rounded-2xl overflow-hidden bg-surface border border-border",
        "shadow-[0_8px_40px_-12px_rgba(34,30,24,0.18)]",
        "p-8 select-none cursor-default",
        className
      )}
    >
      {/* Dynamic shimmer overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(circle at ${50 + rotate.y * 2}% ${50 + rotate.x * 2}%, rgba(216,155,72,0.3), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-5">
          <Avatar size={80} rounded="rounded-xl" />
        </div>

        <h3 className="font-display text-2xl font-bold text-ink mb-1">{profile.name}</h3>
        <p className="text-sm text-ink-muted mb-4">{profile.roles.join(" · ")}</p>

        <div className="flex items-center gap-1.5 text-xs text-ink-muted mb-6">
          <MapPin size={12} />
          <span>{profile.location}</span>
        </div>

        <div className="flex gap-3">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={cn(
                "flex items-center justify-center w-9 h-9 rounded-lg",
                "bg-surface-2 text-ink-muted hover:text-accent hover:bg-border",
                "transition-colors border border-border"
              )}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
