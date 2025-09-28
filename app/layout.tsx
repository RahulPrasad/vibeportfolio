import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "VibePortfolio - Modern Portfolio Template",
  description: "A modern, production-ready portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for developers, designers, and creators.",
  keywords: ["portfolio", "next.js", "typescript", "tailwind css", "react", "developer", "designer"],
  authors: [{ name: "VibePortfolio" }],
  creator: "VibePortfolio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: "VibePortfolio - Modern Portfolio Template",
    description: "A modern, production-ready portfolio template built with Next.js, TypeScript, and Tailwind CSS.",
    siteName: "VibePortfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "VibePortfolio - Modern Portfolio Template",
    description: "A modern, production-ready portfolio template built with Next.js, TypeScript, and Tailwind CSS.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
