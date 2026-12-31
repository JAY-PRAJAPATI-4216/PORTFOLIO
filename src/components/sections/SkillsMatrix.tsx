"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Accessibility,
  Atom,
  Braces,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  HardDrive,
  Layers,
  Network,
  Palette,
  PenTool,
  Route,
  Server,
  ShieldCheck,
  Sparkles,
  Table,
  Terminal,
  Webhook,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  skillCategories,
  type SkillCategory,
  type SkillCategoryId,
} from "@/data/skills";

const ICON_MAP: Record<string, LucideIcon> = {
  layers: Layers,
  atom: Atom,
  wind: Wind,
  sparkles: Sparkles,
  code: Code2,
  server: Server,
  route: Route,
  network: Network,
  webhook: Webhook,
  braces: Braces,
  fileCode: FileCode,
  terminal: Terminal,
  cpu: Cpu,
  database: Database,
  hardDrive: HardDrive,
  table: Table,
  gitBranch: GitBranch,
  wrench: Wrench,
  cloud: Cloud,
  shieldCheck: ShieldCheck,
  compass: Compass,
  palette: Palette,
  accessibility: Accessibility,
  penTool: PenTool,
};

function accentBadgeClasses(accent: SkillCategory["accent"]): string {
  switch (accent) {
    case "mint":
      return "bg-mint/55 text-plum border-mint/70";
    case "coral":
      return "bg-coral/40 text-plum border-coral/60";
    case "periwinkle":
    default:
      return "bg-periwinkle/15 text-periwinkle border-periwinkle/30";
  }
}

export function SkillsMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | SkillCategoryId>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Interactive category filter */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={`relative min-h-[42px] rounded-[18px_10px_18px_12px] px-4 py-2 text-sm font-medium transition ${
            selectedCategory === "all" ? "text-plum" : "text-slate hover:text-plum"
          }`}
        >
          {selectedCategory === "all" && (
            <motion.span
              layoutId="skills-filter-pill"
              className="glass-surface-strong absolute inset-0 -z-10 rounded-[18px_10px_18px_12px]"
            />
          )}
          All Categories
        </button>

        {skillCategories.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category.id)}
              className={`relative min-h-[42px] rounded-[18px_10px_18px_12px] px-4 py-2 text-sm font-medium transition ${
                active ? "text-plum" : "text-slate hover:text-plum"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-filter-pill"
                  className="glass-surface-strong absolute inset-0 -z-10 rounded-[18px_10px_18px_12px]"
                />
              )}
              {category.title}
            </button>
          );
        })}
      </div>

      {/* Categories & Skill Cards */}
      <div className="space-y-10">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            aria-labelledby={`skill-cat-${category.id}`}
            className="space-y-4"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id={`skill-cat-${category.id}`}
                  className="font-heading text-xl font-bold text-plum sm:text-2xl"
                >
                  {category.title}
                </h2>
                <p className="mt-1 text-sm text-slate">{category.subtitle}</p>
              </div>
              <span
                className={`inline-flex w-fit items-center rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider ${accentBadgeClasses(
                  category.accent
                )}`}
              >
                {category.skills.length} Technologies
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.skills.map((skill) => {
                const Icon = ICON_MAP[skill.iconKey] ?? Code2;
                return (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="glass-surface flex flex-col justify-between gap-4 rounded-[26px_14px_26px_16px] p-5 transition-colors hover:border-periwinkle/45"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${accentBadgeClasses(
                          category.accent
                        )}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="glass-pill rounded-full px-2.5 py-1 font-mono-tech text-[11px] text-plum">
                        {skill.focusTag}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-semibold text-plum">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate">
                        {skill.context}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

