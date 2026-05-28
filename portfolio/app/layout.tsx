import type { Metadata, Viewport } from "next";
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
  title: "Sri Sai Charan Kumar | Product Manager & AI Enthusiast",
  description: "Next-level AI Product Manager portfolio showcasing product thinking, workflow optimization, and AI-driven problem solving.",
  keywords: ["Product Manager", "AI", "Product Design", "Workflow Optimization", "Product Strategy"],
  authors: [{ name: "Sri Sai Charan Kumar" }],
  openGraph: {
    title: "Sri Sai Charan Kumar | Product Manager & AI Enthusiast",
    description: "Building scalable product experiences through workflow optimization, user-centric thinking, and AI-driven problem solving.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#00d4ff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-background`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
