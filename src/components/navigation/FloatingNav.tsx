"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  Cpu,
  Layers,
  Menu,
  Milestone,
  Moon,
  Send,
  Sun,
  User,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getConfiguredSocialLinks } from "@/data/social-links";
import { useTheme } from "@/components/ui/ThemeProvider";
import { SocialIcon } from "@/components/ui/SocialIcon";

export const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Compass },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: Layers },
  { href: "/skills", label: "Skills", icon: Cpu },
  { href: "/journey", label: "Journey", icon: Milestone },
  { href: "/contact", label: "Contact", icon: Send },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function FloatingNav() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const configuredSocials = getConfiguredSocialLinks();

  const activeItem =
    NAV_ITEMS.find((item) => isRouteActive(pathname, item.href)) ?? NAV_ITEMS[0];

  return (
    <>
      {/* Desktop Floating Asymmetric Glass Architecture */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 hidden px-6 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Brand Monogram Island */}
          <Link
            href="/"
            aria-label={`${profile.fullName} — Home`}
            className="glass-surface pointer-events-auto group flex items-center gap-3 rounded-[22px_12px_22px_16px] px-3.5 py-2 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[14px_8px_14px_10px] bg-plum font-heading text-sm font-bold tracking-tight text-ivory transition-colors group-hover:bg-periwinkle">
              {profile.initials}
            </span>
            <span className="hidden flex-col lg:flex">
              <span className="font-heading text-xs font-semibold tracking-tight text-plum">
                {profile.shortName}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-slate">
                {profile.location}
              </span>
            </span>
          </Link>

          {/* Center Floating Navigation Dock */}
          <nav
            aria-label="Primary navigation"
            className="glass-surface-strong pointer-events-auto flex items-center gap-1 rounded-[28px_14px_28px_18px] p-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-[40px] items-center gap-2 rounded-[20px_10px_20px_14px] px-3.5 py-2 text-xs font-medium transition-colors duration-200 lg:px-4 lg:text-[13px] ${
                    active
                      ? "text-plum"
                      : "text-slate hover:text-plum"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-[20px_10px_20px_14px] border border-periwinkle/30 bg-lavender/90 shadow-[0_8px_22px_-10px_rgba(133,133,245,0.55)] dark:bg-periwinkle/20"
                    />
                  )}
                  <Icon
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      active ? "text-periwinkle scale-110" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Companion Status & Theme Capsule */}
          <div className="pointer-events-auto flex items-center gap-2">
            {profile.availability.confirmed && (
              <Link
                href="/contact"
                className="glass-pill hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-plum transition hover:border-periwinkle/45 xl:inline-flex"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{profile.availability.label}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="glass-surface flex h-11 w-11 items-center justify-center rounded-[18px_10px_18px_12px] text-plum transition hover:border-periwinkle/45 hover:text-periwinkle"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Top Compact Identity Strip */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <Link
            href="/"
            className="glass-surface pointer-events-auto flex min-h-[44px] items-center gap-2.5 rounded-[18px_10px_18px_12px] px-3 py-1.5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-[10px_6px_10px_8px] bg-plum font-heading text-xs font-bold text-ivory">
              {profile.initials}
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-plum">
              {activeItem.label}
            </span>
          </Link>

          <div className="pointer-events-auto flex items-center gap-2">
            {profile.availability.confirmed && (
              <Link
                href="/contact"
                aria-label={profile.availability.label}
                className="glass-pill flex h-11 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium text-plum"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Open</span>
              </Link>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="glass-surface flex h-11 w-11 items-center justify-center rounded-[16px_10px_16px_10px] text-plum"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Expandable Glass Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-plum/20 backdrop-blur-sm md:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface-strong fixed bottom-24 left-3 right-3 mx-auto max-w-md rounded-[28px_16px_28px_20px] p-4"
            >
              <div className="mb-3 flex items-center justify-between border-b border-periwinkle/15 pb-2.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate">
                  Navigation Index
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-plum hover:bg-lavender/70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex min-h-[46px] items-center gap-2.5 rounded-[16px_10px_16px_10px] px-3.5 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-lavender text-plum border border-periwinkle/30 dark:bg-periwinkle/20"
                          : "text-slate hover:bg-white/60 hover:text-plum dark:hover:bg-white/5"
                      }`}
                    >
                      <Icon className="h-4 w-4 text-periwinkle" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              {configuredSocials.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-periwinkle/15 pt-3">
                  {configuredSocials.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.id === "email" ? undefined : "_blank"}
                      rel={link.id === "email" ? undefined : "noopener noreferrer"}
                      className="glass-pill inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-xs text-plum"
                    >
                      <SocialIcon platform={link.id} className="h-3.5 w-3.5" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Bottom Dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-md md:hidden"
      >
        <div className="glass-surface-strong flex items-center justify-between gap-1 rounded-[26px_14px_26px_18px] p-1.5">
          {[NAV_ITEMS[0], NAV_ITEMS[2], NAV_ITEMS[3], NAV_ITEMS[5]].map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px_10px_18px_12px] px-1 text-[10px] font-medium transition ${
                  active ? "text-plum" : "text-slate"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 -z-10 rounded-[18px_10px_18px_12px] border border-periwinkle/30 bg-lavender/90 dark:bg-periwinkle/20"
                  />
                )}
                <Icon className="h-4 w-4 text-periwinkle" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label="Open full navigation index"
            className={`flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px_10px_18px_12px] px-1 text-[10px] font-medium transition ${
              drawerOpen ? "bg-plum text-ivory" : "text-plum"
            }`}
          >
            {drawerOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>More</span>
          </button>
        </div>
      </nav>
    </>
  );
}

