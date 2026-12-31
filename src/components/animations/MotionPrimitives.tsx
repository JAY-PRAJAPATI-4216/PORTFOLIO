"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile } from "@/data/profile";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className = "",
  strength = 0.24,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-magnetic="true"
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function AmbientCanvas() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const ySlow = useTransform(scrollY, [0, 1400], [0, -90]);
  const yReverse = useTransform(scrollY, [0, 1400], [0, 75]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="editorial-grid-bg absolute inset-0 opacity-65" />

      {/* Soft ambient refractive orbs */}
      <motion.div
        style={prefersReduced ? undefined : { y: ySlow }}
        className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(133,133,245,0.22)_0%,rgba(133,133,245,0)_72%)] blur-2xl"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: yReverse }}
        className="absolute -right-28 top-1/4 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(169,235,215,0.34)_0%,rgba(169,235,215,0)_72%)] blur-2xl"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: ySlow }}
        className="absolute bottom-[-120px] left-1/3 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,183,167,0.24)_0%,rgba(255,183,167,0)_72%)] blur-2xl"
      />
    </div>
  );
}

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      const seen = window.sessionStorage.getItem("portfolio_preloader_seen");
      if (!seen) {
        const startTimer = window.setTimeout(() => {
          setShow(true);
        }, 0);
        const endTimer = window.setTimeout(() => {
          setShow(false);
          window.sessionStorage.setItem("portfolio_preloader_seen", "1");
        }, 850);
        return () => {
          window.clearTimeout(startTimer);
          window.clearTimeout(endTimer);
        };
      }
    } catch {
      // Ignore storage unavailability
    }
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ivory/95 backdrop-blur-xl"
          aria-label="Loading portfolio"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="glass-surface-strong flex h-20 w-20 items-center justify-center rounded-[26px_14px_26px_14px]"
            >
              <span className="font-heading text-2xl font-bold tracking-tight text-plum">
                {profile.initials}
              </span>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-0.5 rounded-full bg-periwinkle"
            />
            <button
              type="button"
              onClick={() => setShow(false)}
              className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate hover:text-plum"
            >
              Entering Studio
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

