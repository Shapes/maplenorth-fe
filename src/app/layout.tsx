import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF9F6",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://maplenorth.org"),
  title: {
    default: "MapleNorth — AI Brand Identity Generator",
    template: "%s | MapleNorth",
  },
  description:
    "Describe your brand. AI builds the identity. Get name ideas, color palettes, logos, illustrations, and copy — all in minutes.",
  openGraph: {
    siteName: "MapleNorth",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MapleNorth — AI Brand Identity Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MapleNorth — AI Brand Identity Generator",
    description:
      "Describe your brand. AI builds the identity. Get name ideas, color palettes, logos, illustrations, and copy — all in minutes.",
    images: ["/og-image.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MapleNorth",
  url: "https://maplenorth.org",
  description:
    "AI-powered brand identity generator that creates complete brand packages from a simple brief.",
  parentOrganization: {
    "@type": "Organization",
    name: "Shape d.o.o.",
    url: "https://shape-labs.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink font-satoshi">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
