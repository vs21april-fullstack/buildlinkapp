import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { CookieConsent } from "@/components/cookie-consent";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteDescription =
  "CrewUp is the marketplace for general contractors to find trusted subcontractors and build stronger teams. Post projects, find work, and connect with verified construction professionals nationwide.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CrewUp — Build Better. Together.",
    template: "%s | CrewUp",
  },
  description: siteDescription,
  applicationName: "CrewUp",
  keywords: [
    "subcontractors",
    "general contractors",
    "construction marketplace",
    "find subcontractors",
    "construction jobs",
    "construction trades",
    "hire contractors",
    "post construction projects",
    "CrewUp",
  ],
  authors: [{ name: "CrewUp" }],
  creator: "CrewUp",
  publisher: "Robb Building Materials Co.",
  category: "construction",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "CrewUp",
    locale: "en_US",
    title: "CrewUp — Build Better. Together.",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "CrewUp — Build Better. Together.",
    description: siteDescription,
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
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
