import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google"; // Modern typography
import "./globals.css";
import Providers from "./Providers";
import Navbar from "@/components/layout/Navbar";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Modern Pokédex | An Interactive Search Experience",
  description: "A visually stunning, highly interactive Pokédex built with Next.js, Framer Motion, and Tailwind CSS. Explore all generations of Pokémon.",
  keywords: ["Pokedex", "Pokemon", "React", "Next.js", "Framer Motion"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} antialiased dark`}
    >
      <body className="min-h-screen bg-neutral-100 dark:bg-[#121212] text-neutral-900 dark:text-neutral-50 transition-colors duration-300 font-sans flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
