import type { Metadata } from "next";
import { Outfit, Work_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // Update to the production domain before going live
  metadataBase: new URL("https://launchnest.example.com"),
  title: "LaunchNest — Landing Pages That Convert | React & Next.js Studio",
  description:
    "LaunchNest designs and builds modern, conversion-focused landing pages with React and Next.js. Clean layouts, fast load times and smooth mobile experiences that turn visitors into leads.",
  keywords: [
    "landing page design",
    "landing page development",
    "React landing page",
    "Next.js landing page",
    "conversion-focused design",
    "LaunchNest",
  ],
  openGraph: {
    title: "LaunchNest — Landing Pages That Convert",
    description:
      "Conversion-focused landing pages built with React and Next.js. One thing, done well.",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${workSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
