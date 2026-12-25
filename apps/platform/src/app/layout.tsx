import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PlatformProvider } from "@/providers/platform-provider";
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
  title: {
    default: "DataRay Core — Central Management Platform",
    template: "%s | DataRay Core",
  },
  description:
    "One Platform. Multiple Operations. Unified Intelligence. Enterprise SaaS & Operations Platform for DataRay Technologies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full bg-background text-foreground">
        <PlatformProvider>{children}</PlatformProvider>
      </body>
    </html>
  );
}
