"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Cpu, Lightbulb, Sparkles } from "lucide-react";

const PILLARS = [
  {
    id: "fullstack",
    label: "Full-Stack Developer",
    eyebrow: "01 · Systems & Interfaces",
    headline: "End-to-end architecture from database schema to tactile UI.",
    description:
      "Designing cohesive full-stack applications where clean backend API contracts, typed data models, and expressive frontend interfaces operate as one unified system.",
    focusTags: ["Next.js & TypeScript", "REST APIs & Validation", "Relational & Document Data"],
    icon: Code2,
    tint: "bg-periwinkle/15 text-periwinkle",
  },
  {
    id: "problem-solver",
    label: "Creative Problem Solver",
    eyebrow: "02 · Analytical Clarity",
    headline: "Turning ambiguous requirements into structured, elegant solutions.",
    description:
      "Breaking down real-world constraints carefully—weighing edge cases, accessibility, and maintainability before writing code.",
    focusTags: ["Systems Thinking", "Edge-Case Resilience", "Clean Abstractions"],
    icon: Lightbulb,
    tint: "bg-mint/55 text-plum",
  },
  {
    id: "software",
    label: "Software Developer",
    eyebrow: "03 · Engineering Craft",
    headline: "Readable, testable, modular code built to evolve gracefully.",
    description:
      "Applying core Information Technology fundamentals—data structures, separation of concerns, and semantic design—across every layer of the stack.",
    focusTags: ["Modular TypeScript", "Performance Budgets", "Semantic Standards"],
    icon: Cpu,
    tint: "bg-coral/40 text-plum",
  },
  {
    id: "enthusiast",
    label: "Technology Enthusiast",
    eyebrow: "04 · Continuous Exploration",
    headline: "Curious about modern web capabilities, motion, and developer craft.",
    description:
      "Constantly experimenting with emerging frontend patterns, spatial glass aesthetics, and reliable developer tooling to sharpen every build.",
    focusTags: ["Motion Ergonomics", "Design Systems", "Modern Tooling"],
    icon: Sparkles,
    tint: "bg-lavender text-periwinkle",
  },
] as const;

export function HomeInteractiveIntro() {
  const [activeId, setActiveId] = useState<string>(PILLARS[0].id);
  const current = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const Icon = current.icon;

  return (
    <section aria-labelledby="identity-lens-heading" className="py-12 sm:py-16">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
            Interactive Identity
          </p>
          <h2
            id="identity-lens-heading"
            className="mt-2 font-heading text-2xl font-bold tracking-tight text-plum sm:text-3xl"
          >
            Four lenses on{" "}
            <span className="font-serif-editorial text-3xl font-normal italic text-periwinkle sm:text-4xl">
              how I build
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate">
          Select a discipline below to inspect the engineering principles behind my work.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left interactive tabs */}
        <div
          role="tablist"
          aria-label="Engineering disciplines"
          className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
        >
          {PILLARS.map((pillar) => {
            const selected = pillar.id === activeId;
            const PillarIcon = pillar.icon;

            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(pillar.id)}
                className={`relative flex min-h-[56px] items-center justify-between gap-3 rounded-[22px_12px_22px_14px] px-4 py-3.5 text-left transition ${
                  selected
                    ? "glass-surface-strong text-plum"
                    : "border border-periwinkle/15 bg-white/30 text-slate hover:bg-white/55 hover:text-plum dark:bg-white/5 dark:hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${pillar.tint}`}
                  >
                    <PillarIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-sm font-semibold sm:text-base">
                    {pillar.label}
                  </span>
                </div>
                {selected && (
                  <motion.span
                    layoutId="intro-pillar-dot"
                    className="h-2.5 w-2.5 rounded-full bg-periwinkle"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right glass detail panel */}
        <div className="glass-surface-strong relative overflow-hidden rounded-[32px_18px_32px_22px] p-6 sm:p-8 lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
                    {current.eyebrow}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${current.tint}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold leading-snug text-plum sm:text-3xl">
                  {current.headline}
                </h3>

                <p className="text-base leading-relaxed text-slate">
                  {current.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-periwinkle/15 pt-5">
                {current.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-pill rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-plum"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

