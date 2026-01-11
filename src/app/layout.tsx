import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://romarketcap.ro'),
  title: {
    default: "RoMarketCap | Inteligență de Piață pentru Companii Românești",
    template: "%s | RoMarketCap"
  },
  description: "Platforma #1 de analiză, evaluări și date financiare pentru companiile private și publice din România. Vezi scorul RoMC și estimări de piață.",
  keywords: ["companii romania", "cifra de afaceri", "profit", "evaluare firme", "romarketcap", "bvb"],
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: 'https://romarketcap.ro',
    siteName: 'RoMarketCap',
    images: [
      {
        url: '/og-default.png', // We'll need to create this or assume it exists
        width: 1200,
        height: 630,
        alt: 'RoMarketCap Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@romarketcap',
    creator: '@romarketcap',
  },
};

import CookieBanner from "@/components/CookieBanner";

import { AiProvider } from "@/context/AiContext";
import RoMcAiWidget from "@/components/RoMcAiWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground flex flex-col`}
      >
        <AiProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <RoMcAiWidget />
        </AiProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
