import type { Metadata } from "next";
import { getSiteUrl, profile } from "@/data/profile";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetaOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const fullTitle =
    path === "/"
      ? `${profile.fullName} — ${profile.seo.titleSuffix}`
      : `${title} · ${profile.fullName}`;

  return {
    title: fullTitle,
    description,
    keywords: profile.seo.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: fullTitle,
      description,
      siteName: `${profile.fullName} Portfolio`,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

