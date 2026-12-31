import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { getConfiguredSocialLinks } from "@/data/social-links";
import { SocialIcon } from "@/components/ui/SocialIcon";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/journey", label: "Journey" },
  { href: "/contact", label: "Contact" },
];

export function MinimalFooter() {
  const currentYear = new Date().getFullYear();
  const configuredSocials = getConfiguredSocialLinks();

  return (
    <footer className="mt-24 border-t border-periwinkle/15 pb-28 pt-12 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-surface rounded-[32px_18px_32px_22px] p-6 sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-md space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[14px_8px_14px_10px] bg-plum font-heading text-sm font-bold text-ivory">
                  {profile.initials}
                </span>
                <div>
                  <p className="font-heading text-base font-semibold text-plum">
                    {profile.fullName}
                  </p>
                  <p className="flex items-center gap-1.5 font-mono-tech text-xs text-slate">
                    <MapPin className="h-3.5 w-3.5 text-periwinkle" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate">
                {profile.introduction}
              </p>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-10">
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
                {FOOTER_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-slate transition-colors hover:text-plum"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {configuredSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.id === "email" ? undefined : "_blank"}
                      rel={social.id === "email" ? undefined : "noopener noreferrer"}
                      className="glass-pill inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-plum transition hover:border-periwinkle/50"
                    >
                      <SocialIcon platform={social.id} className="h-3.5 w-3.5 text-periwinkle" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-slate" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-periwinkle/15 pt-5 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {profile.fullName}. Crafted with clarity &amp; clean engineering.
            </p>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider">
              Next.js · TypeScript · Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

