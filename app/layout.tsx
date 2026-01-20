import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palestinian Flavors | 15 Famous Authentic Recipes",
  description: "Discover 15 authentic Palestinian recipes crafted with love. From Musakhan to Makloubeh, experience the rich culinary heritage of Palestine.",
  keywords: ["Palestinian food", "recipes", "Musakhan", "Makloubeh", "Falafel", "Middle Eastern cuisine", "authentic recipes"],
  authors: [{ name: "Malak Miqdad" }],
  openGraph: {
    title: "Palestinian Flavors | 15 Famous Authentic Recipes",
    description: "Discover authentic Palestinian recipes crafted with love.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
