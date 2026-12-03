
import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footet";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yappery | A Blog About Everything",
    template: "%s | Yappery",
  },
  description:
    "Welcome to Yappery — a personal blogging platform to explore ideas, share thoughts, and read articles on technology, programming, creativity, life, and everything in between.",
  keywords: [
    "Yappery",
    "personal blog",
    "technology blog",
    "programming blog",
    "developer blog",
    "articles",
    "thoughts and ideas",
    "open-source blogging platform",
  ],
  openGraph: {
    title: "Yappery | A Blog About Everything",
    description:
      "Explore ideas, share thoughts, and discover articles on technology, programming, creativity, life, and more.",
    siteName: "Yappery",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        geist.variable,
        jetbrainsMono.variable,
        "antialiased"
      )}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-background font-sans text-foreground antialiased transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={<div className="h-16" />}>
            <Header />
          </Suspense>
          <Toaster />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
