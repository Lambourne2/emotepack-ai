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
  title: "EmotePack.ai — full twitch emote packs in 60 seconds",
  description:
    "AI-generate a complete 6-emote pack — 3 sizes, animated webp, transparent png, twitch-spec zip. $9 a pack. Ship in a minute.",
  openGraph: {
    title: "EmotePack.ai — full twitch emote packs in 60 seconds",
    description:
      "AI-generate a complete 6-emote pack — 3 sizes, animated webp, transparent png, twitch-spec zip.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
