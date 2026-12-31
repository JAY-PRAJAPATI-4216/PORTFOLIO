"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import {
  AmbientCanvas,
  Preloader,
} from "@/components/animations/MotionPrimitives";
import { FloatingNav } from "@/components/navigation/FloatingNav";
import { PageTransition } from "@/components/layout/PageTransition";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { BackToTop } from "@/components/layout/BackToTop";
import { ContentGuard } from "@/components/layout/ContentGuard";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-plum focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to main content
        </a>
        <AmbientCanvas />
        <ContentGuard />
        <Preloader />
        <FloatingNav />
        <main
          id="main-content"
          className="mx-auto min-h-[75vh] max-w-7xl px-4 pt-24 sm:px-6 md:pt-28 lg:px-8"
        >
          <PageTransition>{children}</PageTransition>
        </main>
        <MinimalFooter />
        <BackToTop />
      </MotionConfig>
    </ThemeProvider>
  );
}

