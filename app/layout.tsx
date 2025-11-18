import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Truth on Your Plate | Clean Food Movement",
  description: "Uncovering the truth about adulteration and supporting organic farmers. Join the movement for honest food.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-stone-50 text-stone-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}