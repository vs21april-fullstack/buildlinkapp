import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { CookieConsent } from "@/components/cookie-consent";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});
const siteDescription =
  "BuildLink is the marketplace for general contractors to find trusted subcontractors and build stronger teams. Post projects, find work, and connect with verified construction professionals nationwide.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BuildLink — Build Better. Together.",
    template: "%s | BuildLink",
  },
  description: siteDescription,
  applicationName: "BuildLink",
  keywords: [
    "subcontractors",
    "general contractors",
    "construction marketplace",
    "find subcontractors",
    "construction jobs",
    "construction trades",
    "hire contractors",
    "post construction projects",
    "BuildLink",
  ],
  authors: [{ name: "BuildLink" }],
  creator: "BuildLink",
  publisher: "Robb Building Materials Co.",
  category: "construction",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "BuildLink",
    locale: "en_US",
    title: "BuildLink — Build Better. Together.",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "BuildLink — Build Better. Together.",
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
