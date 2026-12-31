export type SocialPlatform = "email" | "github" | "linkedin" | "instagram";

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string | null;
  handle: string | null;
}

export const socialLinks: SocialLinkItem[] = [
  {
    id: "email",
    label: "Email",
    href: null,
    handle: null,
  },
  {
    id: "github",
    label: "GitHub",
    href: null,
    handle: null,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: null,
    handle: null,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: null,
    handle: null,
  },
];

export function getConfiguredSocialLinks(): Array<SocialLinkItem & { href: string }> {
  return socialLinks.filter(
    (item): item is SocialLinkItem & { href: string } =>
      typeof item.href === "string" &&
      item.href.trim().length > 0 &&
      item.href.trim() !== "#"
  );
}
