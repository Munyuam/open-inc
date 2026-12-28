import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Open — products",
    template: "%s | Open",
  },
  description:
    "Open builds and operates software products, specified in plain words and designed to stay dependable in daily use.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skipLink" href="#main">
          Skip to main content
        </a>
        {children}
        <Footer />
      </body>
    </html>
  );
}
