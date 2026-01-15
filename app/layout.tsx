import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Correct import for Google Fonts
import "./globals.css";
import clsx from "clsx";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nano Banana | Future of Freshness",
  description: "Premium cold-pressed juice experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scrollbar-none">
      <body
        className={clsx(
          outfit.variable,
          "antialiased min-h-screen"
        )}
      >
        {children}
      </body>
    </html>
  );
}
