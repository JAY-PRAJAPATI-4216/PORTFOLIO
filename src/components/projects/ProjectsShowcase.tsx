"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`relative min-h-[42px] rounded-[18px_10px_18px_12px] px-4 py-2 text-sm font-medium transition ${
                active ? "text-plum" : "text-slate hover:text-plum"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="projects-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="glass-surface-strong absolute inset-0 -z-10 rounded-[18px_10px_18px_12px]"
                />
              )}
              <span>{category}</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <div
              key={project.slug}
              className={index === 0 && filteredProjects.length > 1 ? "md:col-span-2" : ""}
            >
              <ProjectCard
                project={project}
                featuredWide={index === 0 && filteredProjects.length > 1}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-surface rounded-[28px_16px_28px_18px] p-10 text-center">
          <p className="font-heading text-lg font-semibold text-plum">
            No published projects in {activeCategory} yet
          </p>
          <p className="mt-2 text-sm text-slate">
            Select &ldquo;All&rdquo; or another category to explore live deployments.
          </p>
        </div>
      )}
    </div>
  );
}

