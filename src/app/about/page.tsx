import Image from "next/image";
import { ArrowRight, Compass, GraduationCap, HeartHandshake, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { journeyEntries } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { GlassButton } from "@/components/ui/GlassButton";

export const metadata = createPageMetadata({
  title: "About",
  description: `Learn about ${profile.fullName} — ${profile.profession} based in ${profile.location}.`,
  path: "/about",
});

export default function AboutPage() {
  const educationMilestones = journeyEntries.slice(0, 3);

  return (
    <div className="space-y-14 pb-8">
      {/* Editorial Intro Header */}
      <Reveal>
        <section className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
              About &amp; Perspective
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-plum sm:text-5xl">
              Thoughtful software built at the intersection of{" "}
              <span className="font-serif-editorial font-normal italic text-periwinkle">
                engineering &amp; design
              </span>
              .
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
              {profile.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-plum">
                <MapPin className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="glass-pill rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-slate">
                {profile.profession}
              </span>
            </div>
          </div>

          <div className="glass-surface-strong overflow-hidden rounded-[32px_16px_32px_20px] p-3 lg:col-span-4">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[22px_12px_22px_14px] bg-lavender/60">
              <Image
                src={profile.profileImage.src}
                alt={profile.profileImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 px-1 font-mono-tech text-[11px] text-slate">
              {profile.fullName} · {profile.location}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Biography & Personal Journey */}
      <Reveal>
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-plum sm:text-3xl">
              Biography &amp; Personal Journey
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate">
              {profile.about.biography.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="rounded-[24px_12px_24px_14px] border border-periwinkle/20 bg-lavender/45 p-5 text-sm leading-relaxed text-plum dark:bg-white/5">
              {profile.about.personalJourneyNote}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="glass-surface rounded-[28px_16px_28px_18px] p-6">
              <div className="flex items-center gap-2.5 text-periwinkle">
                <Compass className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-plum">
                  Technical Interests
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {profile.about.technicalInterests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2.5 text-sm text-plum/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-periwinkle" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-surface rounded-[28px_16px_28px_18px] p-6">
              <div className="flex items-center gap-2.5 text-periwinkle">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-plum">
                  Education Snapshot
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Information Technology student in {profile.location}, focused on software engineering fundamentals, databases, and full-stack web architecture.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Development Philosophy */}
      <Reveal>
        <section aria-labelledby="philosophy-heading" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <HeartHandshake className="h-5 w-5 text-periwinkle" aria-hidden="true" />
            <h2
              id="philosophy-heading"
              className="font-heading text-2xl font-bold text-plum sm:text-3xl"
            >
              Development Philosophy
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {profile.about.philosophy.map((item, idx) => (
              <div
                key={item.title}
                className="glass-surface rounded-[28px_14px_28px_18px] p-6"
              >
                <span className="font-mono-tech text-xs text-periwinkle">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-plum">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Skills & Technologies Summary */}
      <Reveal>
        <section className="glass-surface-strong rounded-[32px_18px_32px_20px] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
                Core Capabilities
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold text-plum">
                Skills &amp; Technologies Overview
              </h2>
            </div>
            <GlassButton href="/skills" variant="secondary">
              <span>Inspect Skills Matrix</span>
              <ArrowRight className="h-4 w-4 text-periwinkle" aria-hidden="true" />
            </GlassButton>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-periwinkle/16 bg-ivory/75 p-4 dark:bg-white/5"
              >
                <h3 className="font-heading text-base font-semibold text-plum">
                  {cat.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-full border border-periwinkle/15 bg-white/75 px-2.5 py-0.5 font-mono-tech text-[11px] text-plum dark:bg-white/10"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Key Milestones */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
                Timeline Highlights
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold text-plum sm:text-3xl">
                Key Milestones
              </h2>
            </div>
            <GlassButton href="/journey" variant="secondary">
              <span>Full Journey Page</span>
              <ArrowRight className="h-4 w-4 text-periwinkle" aria-hidden="true" />
            </GlassButton>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {educationMilestones.map((entry) => (
              <div
                key={entry.id}
                className="glass-surface rounded-[28px_14px_28px_16px] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-periwinkle">
                    {entry.categoryLabel}
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate">
                    {entry.period}
                  </span>
                </div>
                <h3 className="mt-2.5 font-heading text-lg font-bold text-plum">
                  {entry.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-plum/80">
                  {entry.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}

