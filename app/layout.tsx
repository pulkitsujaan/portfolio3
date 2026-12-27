import type { Metadata } from "next";
import { Anton, Montserrat, Pixelify_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const droid = localFont({
  src: "./fonts/droid.otf",
  variable: "--font-droid",
  weight: "400",
  style: "normal",
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pulkitsujaan.dev"),
  title: {
    default: "Pulkit Sujaan — Full-Stack Developer & CSE Student",
    template: "%s | Pulkit Sujaan",
  },
  description:
    "Portfolio of Pulkit Sujaan — Full-stack developer and B.Tech CSE student at IIIT Una. Building React, Next.js, Node.js, and backend systems.",
  keywords: [
    "Pulkit Sujaan",
    "Full-Stack Developer",
    "Software Engineer",
    "IIIT Una",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Freelance Developer",
    "Portfolio",
  ],
  authors: [{ name: "Pulkit Sujaan", url: "https://pulkitsujaan.dev" }],
  creator: "Pulkit Sujaan",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Pulkit Sujaan — Full-Stack Developer",
    description:
      "Full-stack engineering projects, technical capabilities, and freelance inquiries.",
    url: "https://pulkitsujaan.dev",
    type: "website",
    locale: "en_US",
    siteName: "Pulkit Sujaan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pulkit Sujaan — Full-Stack Developer",
    description:
      "Full-stack engineering projects, technical capabilities, and freelance inquiries.",
    creator: "@pulkitsujaan",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${droid.variable} ${montserrat.variable} ${pixelifySans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
