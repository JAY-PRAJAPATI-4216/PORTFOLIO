import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";

export const metadata = createPageMetadata({
  title: "Skills",
  description: `Technical stack across frontend, backend, languages, databases, developer tools, and UI design for ${profile.fullName}.`,
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="space-y-10 pb-8">
      <Reveal>
        <section className="max-w-3xl space-y-4">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
            Technical Toolkit
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-plum sm:text-5xl">
            Capabilities organized with{" "}
            <span className="font-serif-editorial font-normal italic text-periwinkle">
              honest context
            </span>
            .
          </h1>
          <p className="text-base leading-relaxed text-slate sm:text-lg">
            Every technology is grouped by engineering domain and practical application—focusing on real-world capability rather than arbitrary percentage bars.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.08}>
        <SkillsMatrix />
      </Reveal>
    </div>
  );
}

