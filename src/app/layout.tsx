import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VAB | Verified Artist Booking",
  description:
    "VAB is the verified booking platform connecting agents and artists — music profiles, live availability, Zoom consults, contracts, and secure payments in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} dark scroll-smooth`}
    >
      <body className="min-h-full bg-[var(--color-canvas)] font-[family-name:var(--font-body)] text-[var(--color-ink)] antialiased">
        {children}
      </body>
    </html>
  );
}
