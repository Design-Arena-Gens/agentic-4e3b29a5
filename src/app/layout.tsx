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

export const metadata: Metadata = {
  title: "Otlob 2026 · Flavor Intelligence System",
  description:
    "Experience the Otlob 2026 design system prototype – a mobile-first, global food discovery platform rhythmically crafted for clarity, emotion, and speed.",
  metadataBase: new URL("https://agentic-4e3b29a5.vercel.app"),
  openGraph: {
    title: "Otlob 2026 · Flavor Intelligence System",
    description:
      "A next-gen, mobile-first flavor experience with adaptive components, real-time feedback, and vibrant street-food energy.",
    url: "https://agentic-4e3b29a5.vercel.app",
    siteName: "Otlob 2026",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
