import type { Metadata } from "next";
import { Anton, Montserrat, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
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
    "Portfolio of Pulkit Sujaan — Full-stack engineering projects, technical capabilities, and freelance inquiries.",
  openGraph: {
    title: "Pulkit Sujaan — Full-Stack Developer",
    description:
      "Full-stack engineering projects, technical capabilities, and freelance inquiries.",
    type: "website",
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
      className={`${anton.variable} ${montserrat.variable} ${pixelifySans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
