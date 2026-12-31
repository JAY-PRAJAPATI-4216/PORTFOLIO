"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  featuredWide?: boolean;
}

export function ProjectCard({
  project,
  featuredWide = false,
}: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-surface group flex flex-col overflow-hidden rounded-[32px_16px_32px_20px] p-4 transition-shadow duration-300 hover:border-periwinkle/40 hover:shadow-[0_24px_54px_-24px_rgba(133,133,245,0.32)] sm:p-5 ${
        featuredWide ? "lg:grid lg:grid-cols-12 lg:gap-6" : ""
      }`}
    >
      {/* Visual Preview */}
      <Link
        href={`/projects/${project.slug}`}
        className={`relative block overflow-hidden rounded-[22px_12px_22px_14px] bg-lavender/60 ${
          featuredWide ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[290px]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          sizes={
            featuredWide
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 45vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="glass-pill rounded-full px-3 py-1 font-mono-tech text-[11px] font-medium text-plum">
            {project.category}
          </span>
          <span className="rounded-full border border-mint/70 bg-mint/65 px-3 py-1 font-mono-tech text-[11px] font-medium text-plum">
            {project.status}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between pt-4 ${
          featuredWide ? "lg:col-span-6 lg:pt-2" : ""
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="group/title inline-flex items-start gap-2"
            >
              <h3 className="font-heading text-xl font-bold tracking-tight text-plum transition-colors group-hover/title:text-periwinkle sm:text-2xl">
                {project.title}
              </h3>
            </Link>
            <span className="shrink-0 font-mono-tech text-xs text-slate">
              {project.year}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-slate sm:text-[15px]">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-periwinkle/16 bg-ivory/80 px-2.5 py-1 font-mono-tech text-[11px] text-plum dark:bg-white/5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions — strictly verified external URLs only */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-periwinkle/15 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-plum transition-colors hover:text-periwinkle"
          >
            <span>Inspect Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-plum transition hover:border-periwinkle/50"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-plum px-3.5 py-1.5 text-xs font-medium text-ivory transition hover:bg-periwinkle"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Site</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

