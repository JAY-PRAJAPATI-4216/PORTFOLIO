import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";

export const metadata = createPageMetadata({
  title: "Projects",
  description: `Explore software engineering, web development, backend, and experimental projects by ${profile.fullName}.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="space-y-10 pb-8">
      <Reveal>
        <section className="max-w-3xl space-y-4">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
            Selected Works &amp; Architecture
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-plum sm:text-5xl">
            Projects built with{" "}
            <span className="font-serif-editorial font-normal italic text-periwinkle">
              precision &amp; purpose
            </span>
            .
          </h1>
          <p className="text-base leading-relaxed text-slate sm:text-lg">
            Production web platforms, responsive business systems, and interactive digital experiences built for real-world clients and engineering exploration.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.08}>
        <ProjectsShowcase />
      </Reveal>
    </div>
  );
}

