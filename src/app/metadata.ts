import type { Metadata, Viewport } from "next";

/**
 * Drop-in Next.js App Router metadata when serving the generated static assets from /public.
 * If you instead use app/icon.tsx, app/apple-icon.tsx, app/opengraph-image.tsx, and
 * app/twitter-image.tsx, Next.js generates those <link> / <meta> tags automatically.
 */
export const siteMetadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#6366F1",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/twitter-image.png"],
  },
  other: {
    "msapplication-TileColor": "#0F172A",
    "msapplication-config": "/browserconfig.xml",
  },
};

export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6366F1" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
};
