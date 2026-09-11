import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://dukehouse.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Dukehouse • Web Engineering & AI Systems, Without Compromise",
    template: "%s • Dukehouse",
  },
  description:
    "Dukehouse designs and builds digital products, AI systems and cloud architecture — from idea to launch. Product engineering, AI systems, and security reviews for teams that don't compromise.",

  keywords: [
    "web engineering agency",
    "AI systems development",
    "cloud architecture",
    "product engineering",
    "software development Nigeria",
    "website development",
    "product design",
    "programmers"
  ],

  authors: [{ name: "Dukehouse" }],
  creator: "Dukehouse",
  publisher: "Dukehouse",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dukehouse",
    title: "Dukehouse • Web Engineering & AI Systems, Without Compromise",
    description:
      "We design and build digital products, AI systems and cloud systems without compromise — from idea to launch.",
    images: [
      {
        url: "/og-image.png", // 1200x630 recommended
        width: 1200,
        height: 630,
        alt: "Dukehouse — Web Engineering & AI Systems",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Dukehouse • Web Engineering & AI Systems, Without Compromise",
    description:
      "We design and build digital products, AI systems and cloud systems without compromise — from idea to launch.",
    images: ["/og-image.png"],
    // creator: "@yourhandle", // add if you have a Twitter/X handle
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  manifest: "/manifest.json",

  verification: {
    google: "2a311bdbb99b6366",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
