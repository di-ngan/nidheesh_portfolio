import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-6 md:px-16 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-ink-muted font-mono">
          © {new Date().getFullYear()} {profile.name} — Built with Next.js, Tailwind & Motion
        </div>

        <div className="flex gap-6 text-sm text-ink-muted">
          {Object.entries(profile.links)
            .filter(([k]) => k !== "email" && k !== "resume")
            .map(([k, v]) => (
              <a
                key={k}
                href={v}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent capitalize transition-colors"
              >
                {k}
              </a>
            ))}
        </div>

        <a
          href="#hero"
          aria-label="Back to top"
          className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-accent transition-colors"
        >
          <ArrowUp size={14} />
          Top
        </a>
      </div>
    </footer>
  );
}
