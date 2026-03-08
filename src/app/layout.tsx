import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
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
  title: "Family Card 2.0 | Integrated Social Protection Dashboard",
  description:
    "Unified dashboard for Bangladesh social protection programs — beneficiary management, payment tracking, fraud detection, TCB distribution, and disaster response.",
  keywords: [
    "Family Card",
    "Bangladesh",
    "Social Protection",
    "Beneficiary Management",
    "TCB",
    "Fraud Detection",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense>
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}
