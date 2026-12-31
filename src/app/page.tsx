import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, MapPin, Milestone, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { getFeaturedProjects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { journeyEntries } from "@/data/education";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { GlassButton } from "@/components/ui/GlassButton";
import { HeroSpatialPrism } from "@/components/sections/HeroSpatialPrism";
import { HomeInteractiveIntro } from "@/components/sections/HomeInteractiveIntro";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata = createPageMetadata({
  title: "Home",
  description: profile.seo.description,
  path: "/",
});

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const previewSkills = skillCategories.slice(0, 4);
  const previewJourney = journeyEntries.slice(0, 3);

  return (
    <div className="space-y-12 pb-6 sm:space-y-16">
      {/* HERO SECTION */}
      <section
        aria-labelledby="hero-heading"
        className="grid items-center gap-10 pt-2 lg:grid-cols-12 lg:gap-12 lg:pt-6"
      >
        <div className="space-y-7 lg:col-span-7">
          {/* Top identity telemetry pills */}
          <Reveal y={14}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-plum">
                <MapPin className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>

              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-slate">
                <span>{profile.profession}</span>
              </span>

              {profile.availability.confirmed && (
                <span className="inline-flex items-center gap-2 rounded-full border border-mint/80 bg-mint/55 px-3.5 py-1.5 text-xs font-medium text-plum">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{profile.availability.label}</span>
                </span>
              )}
            </div>
          </Reveal>

          {/* Expressive Editorial Typography */}
          <Reveal delay={0.08} y={18}>
            <h1
              id="hero-heading"
              className="font-heading text-4xl font-bold leading-[1.04] tracking-tight text-plum sm:text-6xl xl:text-[68px]"
            >
              <span className="block">{profile.heroHeadline.line1}</span>
              <span className="mt-1 block font-serif-editorial text-5xl font-normal italic text-periwinkle sm:text-7xl xl:text-[78px]">
                {profile.heroHeadline.emphasis}
              </span>
              <span className="mt-1 block">{profile.heroHeadline.line2}</span>
            </h1>
          </Reveal>

          {/* Core Introduction */}
          <Reveal delay={0.14} y={18}>
            <p className="max-w-xl text-base leading-relaxed text-slate sm:text-lg">
              {profile.introduction}
            </p>
          </Reveal>

          {/* Primary CTAs */}
          <Reveal delay={0.2} y={16}>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <GlassButton href="/projects" variant="primary">
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </GlassButton>
              <GlassButton href="/contact" variant="secondary">
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4 text-periwinkle" aria-hidden="true" />
              </GlassButton>
            </div>
          </Reveal>

          {/* Identity Pillar Strip */}
          <Reveal delay={0.26} y={14}>
            <div className="flex flex-wrap gap-2 pt-2">
              {profile.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-periwinkle/16 bg-white/50 px-3 py-1 font-mono-tech text-[11px] text-slate dark:bg-white/5"
                >
                  {role}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Profile & Spatial Glass Visual */}
        <div className="lg:col-span-5">
          <Reveal delay={0.14} y={24}>
            <HeroSpatialPrism />
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE INTRODUCTION SECTION */}
      <Reveal>
        <HomeInteractiveIntro />
      </Reveal>

      {/* TECHNOLOGY STACK PREVIEW */}
      <Reveal>
        <section aria-labelledby="stack-preview-heading" className="py-6 sm:py-10">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
                Technical Architecture
              </p>
              <h2
                id="stack-preview-heading"
                className="mt-2 font-heading text-2xl font-bold tracking-tight text-plum sm:text-3xl"
              >
                Stack &amp;{" "}
                <span className="font-serif-editorial text-3xl font-normal italic text-periwinkle sm:text-4xl">
                  engineering tools
                </span>
              </h2>
            </div>
            <Link
              href="/skills"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-plum transition-colors hover:text-periwinkle"
            >
              <span>View Full Skills Matrix</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewSkills.map((category) => (
              <div
                key={category.id}
                className="glass-surface flex flex-col justify-between gap-4 rounded-[28px_14px_28px_18px] p-5"
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-periwinkle">
                    {category.skills.length} Items
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-plum">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate">
                    {category.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full border border-periwinkle/16 bg-ivory/80 px-2.5 py-1 font-mono-tech text-[11px] text-plum dark:bg-white/5"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* FEATURED PROJECTS */}
      <Reveal>
        <section aria-labelledby="featured-projects-heading" className="py-6 sm:py-10">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
                Selected Architecture
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-2 font-heading text-2xl font-bold tracking-tight text-plum sm:text-3xl"
              >
                Featured{" "}
                <span className="font-serif-editorial text-3xl font-normal italic text-periwinkle sm:text-4xl">
                  projects
                </span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-plum transition-colors hover:text-periwinkle"
            >
              <Layers className="h-4 w-4 text-periwinkle" aria-hidden="true" />
              <span>Explore All Projects</span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <div
                key={project.slug}
                className={index === 0 ? "md:col-span-2" : ""}
              >
                <ProjectCard project={project} featuredWide={index === 0} />
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* SHORT ABOUT & JOURNEY PREVIEW */}
      <Reveal>
        <section aria-label="About and journey overview" className="grid gap-6 py-4 lg:grid-cols-12">
          <div className="glass-surface-strong flex flex-col justify-between gap-6 rounded-[34px_18px_34px_22px] p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                About Perspective
              </span>
              <h2 className="font-heading text-2xl font-bold text-plum sm:text-3xl">
                Engineering rooted in{" "}
                <span className="font-serif-editorial text-3xl font-normal italic text-periwinkle sm:text-4xl">
                  curiosity &amp; craft
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-slate sm:text-base">
                {profile.about.biography[0]}
              </p>
              <p className="text-sm leading-relaxed text-slate sm:text-base">
                {profile.about.biography[2]}
              </p>
            </div>

            <div>
              <GlassButton href="/about" variant="secondary">
                <span>Read Full Biography</span>
                <ArrowRight className="h-4 w-4 text-periwinkle" aria-hidden="true" />
              </GlassButton>
            </div>
          </div>

          <div className="glass-surface flex flex-col justify-between gap-6 rounded-[34px_18px_34px_22px] p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
                <Milestone className="h-3.5 w-3.5" aria-hidden="true" />
                Education &amp; Journey
              </span>
              <h2 className="font-heading text-2xl font-bold text-plum sm:text-3xl">
                Academic foundations &amp;{" "}
                <span className="font-serif-editorial text-3xl font-normal italic text-periwinkle sm:text-4xl">
                  milestones
                </span>
              </h2>

              <div className="space-y-3 pt-1">
                {previewJourney.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-2xl border border-periwinkle/15 bg-ivory/70 p-3.5 dark:bg-white/5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-periwinkle">
                        {entry.categoryLabel}
                      </span>
                      <span className="font-mono-tech text-[11px] text-slate">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1 font-heading text-sm font-semibold text-plum">
                      {entry.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <GlassButton href="/journey" variant="secondary">
                <span>Open Full Timeline</span>
                <ArrowRight className="h-4 w-4 text-periwinkle" aria-hidden="true" />
              </GlassButton>
            </div>
          </div>
        </section>
      </Reveal>

      {/* CONTACT CTA */}
      <Reveal>
        <section
          aria-labelledby="home-cta-heading"
          className="glass-surface-strong relative overflow-hidden rounded-[38px_20px_38px_24px] p-7 sm:p-10 lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-mint/45 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-coral/35 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
                Start a Conversation
              </p>
              <h2
                id="home-cta-heading"
                className="font-heading text-3xl font-bold tracking-tight text-plum sm:text-4xl"
              >
                Have an idea, product, or engineering{" "}
                <span className="font-serif-editorial font-normal italic text-periwinkle">
                  challenge
                </span>{" "}
                to discuss?
              </h2>
              <p className="text-sm leading-relaxed text-slate sm:text-base">
                Reach out directly through the contact form or explore my technical work and background.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <GlassButton href="/contact" variant="primary">
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </GlassButton>
              <GlassButton href="/projects" variant="secondary">
                <span>Browse Projects</span>
              </GlassButton>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

