import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tanishq Farkya | Developer Portfolio",
  description: "MERN Stack Developer focused on real-world impact and performance. Building scalable web apps & intelligent AI-powered systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased dark`}
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
        {children}
      </body>
    </html>
  );
}
