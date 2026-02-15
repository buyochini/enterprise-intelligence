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
  title: "Enterprise Intelligence Solutions | Data-Driven Infrastructure & Analytics",
  description:
    "Enabling revenue growth, operational efficiency, and transparency through intelligent infrastructure, predictive analytics, logistics optimization, and trade intelligence.",
  keywords: [
    "enterprise intelligence",
    "data centre",
    "predictive analytics",
    "logistics optimization",
    "trade intelligence",
    "AI solutions",
    "digital infrastructure",
  ],
  openGraph: {
    title: "Enterprise Intelligence Solutions",
    description:
      "Enabling revenue growth, operational efficiency, and transparency through data-driven solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
