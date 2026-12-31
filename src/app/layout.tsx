import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  IBM_Plex_Mono,
  Instrument_Serif,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { getSiteUrl, profile } from "@/data/profile";
import { getConfiguredSocialLinks } from "@/data/social-links";
import { SiteShell } from "@/components/layout/SiteShell";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F8F4" },
    { media: "(prefers-color-scheme: dark)", color: "#151421" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${profile.fullName} — ${profile.seo.titleSuffix}`,
    template: `%s · ${profile.fullName}`,
  },
  description: profile.seo.description,
  keywords: profile.seo.keywords,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: getSiteUrl(),
    siteName: `${profile.fullName} Portfolio`,
    title: `${profile.fullName} — ${profile.seo.titleSuffix}`,
    description: profile.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — ${profile.seo.titleSuffix}`,
    description: profile.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = getSiteUrl();
  const sameAs = getConfiguredSocialLinks()
    .filter((link) => link.id !== "email")
    .map((link) => link.href);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.fullName} Portfolio`,
        description: profile.seo.description,
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.fullName,
        jobTitle: profile.profession,
        description: profile.introduction,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        url: siteUrl,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="antialiased selection:bg-periwinkle/25 selection:text-plum">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

