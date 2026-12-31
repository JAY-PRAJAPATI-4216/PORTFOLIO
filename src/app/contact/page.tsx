import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { ContactExperience } from "@/components/sections/ContactExperience";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Get in touch with ${profile.fullName} in ${profile.location} via the verified contact form or social channels.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="space-y-10 pb-8">
      <Reveal>
        <section className="max-w-3xl space-y-4">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
            Contact &amp; Collaboration
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-plum sm:text-5xl">
            Let&apos;s build something{" "}
            <span className="font-serif-editorial font-normal italic text-periwinkle">
              thoughtful together
            </span>
            .
          </h1>
          <p className="text-base leading-relaxed text-slate sm:text-lg">
            Based in {profile.location}. Use the validated contact form below or connect through verified social profiles.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.08}>
        <ContactExperience />
      </Reveal>
    </div>
  );
}

