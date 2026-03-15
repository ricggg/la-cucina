import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "La Cucina — Authentic Italian Restaurant",
  description:
    "Experience authentic Italian cuisine crafted with love. Fresh pasta, wood-fired pizzas, and fine wines in the heart of downtown.",
  keywords: [
    "Italian restaurant",
    "pasta",
    "pizza",
    "fine dining",
    "La Cucina",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <div className="relative overflow-hidden">{children}</div>
      </body>
    </html>
  );
}