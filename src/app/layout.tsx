import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { LenisProvider } from "@/providers/LenisProvider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nidheesh V — AI / Backend / Full-Stack Engineer",
  description:
    "Personal portfolio of Nidheesh V, an AI & backend engineer based in Kerala, India. Building scalable systems, LLM-powered products, and elegant interfaces.",
  keywords: ["AI Engineer", "Backend Engineer", "Full-Stack", "Kerala", "India"],
  authors: [{ name: "Nidheesh V" }],
  openGraph: {
    title: "Nidheesh V — AI / Backend / Full-Stack Engineer",
    description: "Personal portfolio of Nidheesh V, an AI & backend engineer.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-bg text-ink">
        <ThemeProvider>
          <LenisProvider>{children}</LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
