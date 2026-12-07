import type { Metadata } from "next";
import "./globals.css";
import { brand } from "@/brand.config";
import { ThemeScript } from "@/components/theme-provider";
import { SiteChrome } from "@/components/site-chrome";
import { GoogleAnalytics, GoogleTagManagerNoScript } from "@/components/seo/google-analytics";

const siteUrl = `https://${brand.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: brand.tagline ? `${brand.name}: ${brand.tagline}` : brand.name,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
  // Every page is canonical to its own URL on the www host ("./" resolves per route).
  alternates: { canonical: "./" },
  openGraph: {
    title: brand.name,
    description: brand.description,
    url: siteUrl,
    siteName: brand.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description: brand.description,
    ...(brand.social.x ? { creator: `@${brand.social.x}` } : {}),
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-black.png`,
  description: brand.description,
  ...(brand.contact.email ? { email: brand.contact.email } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <GoogleTagManagerNoScript />
        <SiteChrome>{children}</SiteChrome>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
