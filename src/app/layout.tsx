import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "HerbalWisdom — Nature's Wisdom for Your Wellbeing",
  description:
    "Discover thousands of natural remedies, holistic cures, and botanical secrets for a healthier, balanced life.",
  keywords: ["herbal remedies", "natural medicine", "holistic healing", "botanicals", "herbalism"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${manrope.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

