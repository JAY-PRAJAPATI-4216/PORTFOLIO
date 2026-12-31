"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

export function HeroSpatialPrism() {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[440px] [perspective:1100px]"
    >
      {/* Floating geometric accent layers behind portrait */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { y: [0, -10, 0], rotate: [0, 3, 0] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 -top-6 -z-10 h-32 w-32 rounded-[30px_14px_30px_14px] border border-periwinkle/25 bg-mint/45 backdrop-blur-md"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { y: [0, 10, 0], rotate: [0, -4, 0] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 -left-4 -z-10 h-28 w-28 rounded-full border border-periwinkle/20 bg-coral/35 backdrop-blur-md"
      />

      {/* Main 3D tilting glass portrait frame */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="glass-surface-strong relative overflow-hidden rounded-[36px_18px_36px_22px] p-3.5 sm:p-4"
      >
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[26px_12px_26px_16px] bg-lavender/60">
          <Image
            src={profile.profileImage.src}
            alt={profile.profileImage.alt}
            fill
            priority
            sizes="(max-width: 768px) 92vw, 440px"
            className="object-cover"
          />

          {/* Top glass telemetry chip */}
          <div className="glass-pill absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full px-3 py-1.5">
            <Compass className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-plum">
              {profile.location}
            </span>
          </div>

          {/* Bottom floating studio card */}
          <div className="glass-surface-strong absolute inset-x-3.5 bottom-3.5 rounded-[20px_10px_20px_12px] p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-heading text-sm font-semibold text-plum">
                  {profile.fullName}
                </p>
                <p className="mt-0.5 text-xs text-slate">
                  {profile.profession}
                </p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-periwinkle/15 text-periwinkle">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

