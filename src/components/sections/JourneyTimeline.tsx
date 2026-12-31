"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  JOURNEY_FILTERS,
  journeyEntries,
  type JourneyKind,
} from "@/data/education";

function kindIcon(kind: JourneyKind) {
  switch (kind) {
    case "education":
      return GraduationCap;
    case "experience":
      return Briefcase;
    case "milestone":
      return Sparkles;
  }
}

export function JourneyTimeline() {
  const [filter, setFilter] = useState<"all" | JourneyKind>("all");

  const items = useMemo(() => {
    if (filter === "all") return journeyEntries;
    return journeyEntries.filter((entry) => entry.kind === filter);
  }, [filter]);

  return (
    <div className="space-y-8">
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter journey milestones"
        className="flex flex-wrap gap-2"
      >
        {JOURNEY_FILTERS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={`relative min-h-[42px] rounded-[18px_10px_18px_12px] px-4 py-2 text-sm font-medium transition ${
                active ? "text-plum" : "text-slate hover:text-plum"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="journey-filter-pill"
                  className="glass-surface-strong absolute inset-0 -z-10 rounded-[18px_10px_18px_12px]"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Vertical staggered editorial timeline */}
      <div className="relative space-y-6 pl-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-periwinkle/25 sm:pl-10 sm:before:left-[15px]">
        {items.map((entry) => {
          const Icon = kindIcon(entry.kind);

          return (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-periwinkle/50 bg-lavender text-periwinkle sm:-left-10 sm:h-8 sm:w-8"
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>

              <div className="glass-surface rounded-[28px_16px_28px_20px] p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="glass-pill rounded-full px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-periwinkle">
                    {entry.categoryLabel}
                  </span>
                  <span className="font-mono-tech text-xs text-slate">
                    {entry.period}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-xl font-bold text-plum sm:text-2xl">
                  {entry.title}
                </h2>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate">
                  <span className="font-medium text-plum/85">{entry.organization}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
                    {entry.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base">
                  {entry.summary}
                </p>

                {entry.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-periwinkle/15 pt-4">
                    {entry.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-plum/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-periwinkle"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

