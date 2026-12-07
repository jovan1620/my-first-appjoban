
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jovan Pangan | Personal Site",
  description: "A personal site built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="flex gap-8 px-8 py-5 border-b bg-white shadow-sm">
          <Link href="/" className="font-semibold hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="font-semibold hover:text-blue-600">
            About
          </Link>
          <Link href="/projects" className="font-semibold hover:text-blue-600">
            Projects
          </Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
