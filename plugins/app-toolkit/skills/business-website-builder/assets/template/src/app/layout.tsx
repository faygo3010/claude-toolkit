import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Pixelify_Sans, Silkscreen } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// Body: Geist stays, because pixel faces aren't readable at paragraph size.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

// Headlines: a pixel face with proper weights and spacing.
const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify",
  weight: "variable",
});

// Small labels and numbers: true 1-bit pixel capitals.
const silkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-silkscreen",
  weight: "400",
});

// The default title leads with the name and says what we do, so a search
// for the brand and a search for the service both match it.
const DEFAULT_TITLE = `${siteConfig.name} | Web Design for Small Businesses in the UK`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "web design",
    "small business websites",
    "website design UK",
    "web designer for cleaning companies",
    "local SEO",
    "Lead & Pixel",
    "Lead and Pixel",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: DEFAULT_TITLE,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: siteConfig.description,
  },
  // Search Console / Bing ownership tokens, set in Vercel's environment
  // variables (they're public tokens, not secrets). Omitted when unset.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

// Structured data: tells search engines this is a business called Lead &
// Pixel, its other spellings, what it does, and how to contact it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      inLanguage: "en-GB",
      publisher: { "@id": `${siteConfig.url}/#business` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      description: siteConfig.description,
      slogan: siteConfig.tagline,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icon.png`,
      image: `${siteConfig.url}/opengraph-image.jpg`,
      email: siteConfig.email,
      telephone: siteConfig.phoneHref.replace("tel:", ""),
      areaServed: { "@type": "Country", name: "United Kingdom" },
      priceRange: "£35–£2,295",
      openingHours: "Mo-Fr 09:00-18:00",
      knowsAbout: ["Web design", "Website development", "Local SEO", "Website hosting"],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#0d0e13",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={cn(
        "h-full antialiased",
        geist.variable,
        geistMono.variable,
        pixelify.variable,
        silkscreen.variable,
      )}
    >
      <body className="grain flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
