import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FolderGit2, Layers } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      path: `/projects/${slug}`,
    });
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-12 pb-8">
      <Reveal>
        <div className="space-y-6">
          <Link
            href="/projects"
            className="glass-pill inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-plum transition hover:border-periwinkle/50"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="glass-pill rounded-full px-3.5 py-1 font-mono-tech text-xs text-periwinkle">
              {project.category}
            </span>
            <span className="rounded-full border border-mint/70 bg-mint/55 px-3.5 py-1 font-mono-tech text-xs text-plum">
              {project.status}
            </span>
            <span className="font-mono-tech text-xs text-slate">
              {project.year}
            </span>
          </div>

          <h1 className="font-heading text-3xl font-bold tracking-tight text-plum sm:text-5xl">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
            {project.overview}
          </p>

          {/* Verified External Links */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface inline-flex min-h-[44px] items-center gap-2 rounded-[20px_10px_20px_12px] px-5 py-2.5 text-sm font-medium text-plum transition hover:border-periwinkle/50"
                >
                  <FolderGit2 className="h-4 w-4 text-periwinkle" aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[20px_10px_20px_12px] bg-plum px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-periwinkle"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Website</span>
                </a>
              )}
            </div>
          )}
        </div>
      </Reveal>

      {/* Primary Visual */}
      <Reveal delay={0.08}>
        <div className="glass-surface-strong overflow-hidden rounded-[34px_18px_34px_22px] p-3 sm:p-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px_12px_24px_16px] bg-lavender/60">
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1180px"
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>

      {/* Problem & Solution */}
      <Reveal>
        <section className="grid gap-6 md:grid-cols-2">
          <div className="glass-surface rounded-[28px_14px_28px_18px] p-6 sm:p-7">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
              01 · Challenge
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-plum">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
              {project.problemStatement}
            </p>
          </div>

          <div className="glass-surface rounded-[28px_14px_28px_18px] p-6 sm:p-7">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
              02 · Engineering Approach
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-plum">
              Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
              {project.solution}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Features & Technology Stack */}
      <Reveal>
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="glass-surface rounded-[28px_14px_28px_18px] p-6 sm:p-7 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-plum">
              Key Features
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-relaxed text-plum/90 sm:text-base"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-periwinkle" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-surface rounded-[28px_14px_28px_18px] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-periwinkle">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold text-plum">
                Technology Stack
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="glass-pill rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-plum"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Development Process */}
      <Reveal>
        <section className="space-y-5">
          <h2 className="font-heading text-2xl font-bold text-plum sm:text-3xl">
            Development Process
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {project.developmentProcess.map((step) => (
              <div
                key={step.phase}
                className="glass-surface rounded-[26px_14px_26px_16px] p-5"
              >
                <p className="font-mono-tech text-xs uppercase tracking-wider text-periwinkle">
                  {step.phase}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Screenshots Gallery */}
      {project.screenshots.length > 0 && (
        <Reveal>
          <section className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-plum sm:text-3xl">
              Screenshots &amp; Views
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.caption}
                  className="glass-surface overflow-hidden rounded-[28px_14px_28px_18px] p-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px_10px_20px_12px] bg-lavender/50">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 px-2 font-mono-tech text-xs text-slate">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </Reveal>
      )}
    </article>
  );
}

