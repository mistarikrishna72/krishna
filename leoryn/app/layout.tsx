import type { Metadata } from "next";
import { Syne, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Syne({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Krishna Mistari | Websites and posters",
  description: "Websites and posters for local businesses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><meta name="darkreader-lock" /></head>
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}