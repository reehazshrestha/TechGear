import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechGear Pro - Premium PC Accessories",
  description: "Your one-stop shop for premium PC components and accessories. Graphics cards, processors, memory, storage, and more.",
  keywords: ["PC accessories", "gaming hardware", "graphics cards", "processors", "RAM", "SSD", "gaming keyboard", "gaming mouse"],
  authors: [{ name: "Reehaz Shrestha" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "TechGear Pro - Premium PC Accessories",
    description: "Your one-stop shop for premium PC components and accessories",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
