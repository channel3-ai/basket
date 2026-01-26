import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "./providers";
import { Analytics } from "@vercel/analytics/next";
import { appConfig, getPageTitle } from "@/lib/config";
import { ConfigStyles } from "@/components/ConfigStyles";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: getPageTitle(),
  description: `Search and discover products with AI-powered search on ${appConfig.name}`,
  icons: {
    icon: appConfig.logo,
    apple: appConfig.logo,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <ConfigStyles />
        <QueryProvider>{children}</QueryProvider>
        <Analytics />
      </body>
    </html>
  );
}
