"use client";

import React from "react";
import Link from "next/link";
import { Magnetic } from "@/components/animations/MotionPrimitives";

interface GlassButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function GlassButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  external = false,
  type = "button",
  disabled = false,
}: GlassButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 rounded-[20px_12px_20px_14px] px-5 py-3 text-sm font-medium transition-all duration-200 min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-plum text-ivory hover:bg-periwinkle hover:text-white shadow-[0_14px_30px_-14px_rgba(41,40,60,0.45)]",
    secondary:
      "glass-surface text-plum hover:border-periwinkle/45 hover:bg-white/80 dark:hover:bg-lavender/90",
    ghost:
      "border border-periwinkle/20 text-plum hover:border-periwinkle/50 hover:bg-lavender/50",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <Magnetic>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
          >
            {children}
          </a>
        </Magnetic>
      );
    }

    return (
      <Magnetic>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </Magnetic>
    );
  }

  return (
    <Magnetic>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={classes}
      >
        {children}
      </button>
    </Magnetic>
  );
}

