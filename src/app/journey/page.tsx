import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";

export const metadata = createPageMetadata({
  title: "Experience & Education",
  description: `Education, academic milestones, hackathons, certifications, and personal engineering journey of ${profile.fullName}.`,
  path: "/journey",
});

export default function JourneyPage() {
  return (
    <div className="space-y-10 pb-8">
      <Reveal>
        <section className="max-w-3xl space-y-4">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
            Experience &amp; Education
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-plum sm:text-5xl">
            An evolving{" "}
            <span className="font-serif-editorial font-normal italic text-periwinkle">
              engineering timeline
            </span>
            .
          </h1>
          <p className="text-base leading-relaxed text-slate sm:text-lg">
            Academic foundations in Information Technology alongside live web platforms shipped for real-world organizations in Gujarat, India.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.08}>
        <JourneyTimeline />
      </Reveal>
    </div>
  );
}

