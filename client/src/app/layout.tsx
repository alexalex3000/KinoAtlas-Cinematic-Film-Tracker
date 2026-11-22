import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KinoAtlas",
  description: "Cinema catalog, film tracker and taste analytics.",
};

export const viewport: Viewport = {
  themeColor: "#121318",
  colorScheme: "dark",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="ru" className={`dark ${inter.variable}`}>
      <body className="bg-background font-sans text-on-background antialiased">
      {children}
      </body>
      </html>
  );
}