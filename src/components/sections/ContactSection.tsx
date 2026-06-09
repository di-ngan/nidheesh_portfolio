"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProfileCard } from "@/components/shared/ProfileCard";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { contact, profile } from "@/data/portfolio";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  date: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

type Status = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setStatus("loading");
    try {
      // TODO: replace with real endpoint (Resend / Formspree / server action)
      await new Promise((res) => setTimeout(res, 1200));
      console.log("Form data:", data);
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  const inputCls = (hasError: boolean) =>
    cn(
      "w-full px-4 py-3 rounded-xl bg-surface border text-ink placeholder:text-ink-muted/50",
      "font-body text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors",
      hasError ? "border-red-500/60" : "border-border focus:border-accent/60"
    );

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-16 bg-bg">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="06 —"
          title="Contact"
          subtitle="Building something interesting? Let's talk."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: ProfileCard + social links */}
          <RevealOnScroll>
            <div className="space-y-8">
              <ProfileCard compact className="bg-surface border border-border rounded-2xl p-4" />

              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Elsewhere
                </h3>
                {contact.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group py-2 border-b border-border hover:border-accent/40 transition-colors"
                  >
                    <span className="text-sm text-ink group-hover:text-accent transition-colors">
                      {s.platform}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">{s.handle}</span>
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${profile.links.email}`}
                className="block text-sm text-accent font-mono hover:underline"
              >
                {profile.links.email}
              </a>
            </div>
          </RevealOnScroll>

          {/* Right: Contact form */}
          <RevealOnScroll delay={0.15}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div>
                <input
                  {...register("name")}
                  placeholder="Your name"
                  className={inputCls(!!errors.name)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="Your email"
                  className={inputCls(!!errors.email)}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div>
                <textarea
                  {...register("message")}
                  placeholder="What's on your mind?"
                  rows={5}
                  className={cn(inputCls(!!errors.message), "resize-none")}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Optional preferred date */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-ink-muted mb-1.5">
                  Preferred call date (optional)
                </label>
                <input
                  {...register("date")}
                  type="date"
                  className={inputCls(false)}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl",
                  "font-mono text-sm uppercase tracking-widest transition-all",
                  "bg-accent text-white hover:bg-accent/90 active:scale-[0.98]",
                  "disabled:opacity-60 disabled:cursor-not-allowed"
                )}
              >
                {status === "loading" ? (
                  <motion.div
                    className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  <Send size={15} />
                )}
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-accent-2"
                  >
                    <CheckCircle size={16} />
                    Message sent! I'll get back to you soon.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-red-500"
                  >
                    <AlertCircle size={16} />
                    Something went wrong. Try emailing directly.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
