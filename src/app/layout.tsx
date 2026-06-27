import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { HomePage } from "@/components/HomePage";
import "./globals.css";

const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/Portfolio_Professional" : "";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sheheryar-78.github.io"),
  title: "Muhammad Sheheryar Subhani | Python Developer & AI Automation Engineer",
  description:
    "Python developer specializing in AI automations, CRM systems, and full stack web development. React, FastAPI, Django, MongoDB. Available for freelance projects.",
  keywords: [
    "Python Developer",
    "AI Automation",
    "React Developer",
    "Full Stack Developer",
    "CRM Development",
    "Freelance Developer Pakistan",
  ],
  authors: [{ name: "Muhammad Sheheryar Subhani" }],
  openGraph: {
    title: "Muhammad Sheheryar Subhani | Python Developer",
    description: "Building AI automations, CRM systems & premium websites. Starting from $100.",
    type: "website",
    locale: "en_US",
    images: [`${basePath}/images/profile.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Sheheryar Subhani | Python Developer",
    description: "AI automations, CRM systems & web development.",
    images: [`${basePath}/images/profile.png`],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
