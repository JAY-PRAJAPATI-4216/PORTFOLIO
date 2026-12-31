import { ArrowLeft, Compass } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center py-12">
      <div className="glass-surface-strong max-w-lg rounded-[36px_18px_36px_22px] p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-lavender text-periwinkle">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono-tech text-xs uppercase tracking-[0.2em] text-periwinkle">
          Error 404 · Route Not Found
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-plum sm:text-4xl">
          This coordinate is{" "}
          <span className="font-serif-editorial font-normal italic text-periwinkle">
            unmapped
          </span>
          .
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
          The page you requested does not exist or may have moved. Return to the main studio or explore projects.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <GlassButton href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back Home</span>
          </GlassButton>
          <GlassButton href="/projects" variant="secondary">
            <span>View Projects</span>
          </GlassButton>
        </div>
      </div>
    </div>
  );
}

