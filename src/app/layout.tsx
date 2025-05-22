import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Fira_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";

import { ThemeProvider } from "@/app/provider";
import "./globals.css";

const poppins = Fira_Mono({
  subsets: ["latin"],
  weight: "400",
  preload: true,
});

// Fallback base URL if env variable is not set
const BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: "Sagar | Portfolio", template: "%s | Sagar" },
  description: "Portfolio by Sagar using Next.js",
  keywords: ["Sagar", "Sagar", "Portfolio", "Web Developer", "Next.js"],
  applicationName: "Sagar's Portfolio",
  authors: {
    name: "Sagar",
    url: BASE_URL,
  },
  creator: "Sagar",
  formatDetection: {
    url: true,
    telephone: true,
    email: true,
    date: true,
    address: true,
  },
  classification: "portfolio",
  category: "portfolio",
  openGraph: {
    title: "Sagar",
    description:
      "Portfolio showcasing Sagar's web development skills using Next.js",
    url: BASE_URL,
    siteName: "Sagar",
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 800,
        height: 600,
        alt: "Sagar Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@thisis_sagar",
    title: "Sagar | Portfolio",
    description: "Portfolio by Sagar using Next.js",
    images: [`${BASE_URL}/og-image.svg`],
    creator: "Sagar",
  },
  facebook: {
    appId: "1174454134198921",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot:
      "index, follow, noarchive, max-snippet:-1, max-image-preview:large",
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      en: `${BASE_URL}/en`,
      es: `${BASE_URL}/es`,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  initialScale: 1,
  maximumScale: 1,
  width: "device-width",
  userScalable: false,
  colorScheme: "dark",
  viewportFit: "contain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className="scrollbar-thumb-rounded-full scrollbar-track-rounded-full scrollbar scrollbar-thumb-slate-700 scrollbar-track-slate-300 h-32 overflow-y-scroll"
    >
      <body className={poppins.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          enableColorScheme
        >
          <Toaster
            gap={5}
            richColors={true}
            position="top-center"
            duration={1500}
            visibleToasts={1}
            expand
            theme="dark"
          />

          {children}

          <NextTopLoader
            color="linear-gradient(to right, rgb(236, 72, 153), rgb(239, 68, 68), rgb(234, 179, 8))"
            speed={700}
            crawlSpeed={700}
          />

          <Analytics mode={"auto"} />
        </ThemeProvider>
      </body>
    </html>
  );
}
