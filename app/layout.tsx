import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://joke-forge.vercel.app"),
  title: {
    default: "JokeForge 🎭 — AI-Powered Pinoy Joke Generator",
    template: "%s | JokeForge",
  },
  description:
    "Generate original Pinoy jokes in seconds — Bisaya, Tagalog, English. AI-powered with Joke Battle, Leaderboard, Favorites, and Share Card.",
  keywords: [
    "Pinoy jokes",
    "Bisaya jokes",
    "Tagalog jokes",
    "AI joke generator",
    "JokeForge",
    "Filipino humor",
    "AI jokes",
  ],
  authors: [{ name: "Seven25-ui", url: "https://github.com/Seven25-ui" }],
  creator: "Seven25-ui",
  verification: {
    google: "2fSJzvRiW2-Hl2vvu2m9E43OcXRcbycLAlkcncDEqss",
  },
  manifest: "/manifest.json",
  themeColor: "#8b5cf6",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "JokeForge",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://joke-forge.vercel.app",
    title: "JokeForge 🎭 — AI-Powered Pinoy Joke Generator",
    description:
      "Generate original Pinoy jokes in seconds — Bisaya, Tagalog, English. AI-powered with Joke Battle, Leaderboard, Favorites, and Share Card.",
    siteName: "JokeForge",
    images: [
      {
        url: "https://joke-forge.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "JokeForge 🎭 — AI-Powered Pinoy Joke Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JokeForge 🎭 — AI-Powered Pinoy Joke Generator",
    description:
      "Generate original Pinoy jokes in seconds — Bisaya, Tagalog, English.",
    images: ["https://joke-forge.vercel.app/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "JokeForge",
    description:
      "AI-powered Pinoy joke generator — Bisaya, Tagalog, English",
    applicationCategory: "Entertainment",
    operatingSystem: "Web",
    url: "https://joke-forge.vercel.app",
    author: {
      "@type": "Person",
      name: "Seven25-ui",
      url: "https://github.com/Seven25-ui",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased`}>
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#18181b",
              border: "1px solid #27272a",
              color: "#f4f4f5",
            },
          }}
        />
        <Analytics />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}