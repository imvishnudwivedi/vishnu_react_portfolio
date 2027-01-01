import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

const description = `${profile.name}, ${profile.role} in ${profile.location}. C# / .NET, React, Next.js, NestJS, AWS, Azure and agentic AI.`;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: `${profile.name} | ${profile.role}`,
  description,
  openGraph: { title: profile.name, description, type: "profile" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1420" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.variable}>
      <body>{children}</body>
    </html>
  );
}
